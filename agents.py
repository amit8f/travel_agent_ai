import os
from dotenv import load_dotenv
from typing import List
from pydantic import BaseModel
from langchain_openai import ChatOpenAI
from langgraph.prebuilt import create_react_agent
from tools import lookup_flights, lookup_hotels, lookup_activities, ALL_TOOLS
from state import AgentState, FlightOption, HotelOption, ActivityOption

# load the keys from env
load_dotenv()

# reset the model
llm = ChatOpenAI(
    model="gpt-4o-mini",
    api_key=os.getenv("OPENAI_API_KEY"),
    temperature=0,
)

class FlightList(BaseModel): flights: List[FlightOption]
class HotelList(BaseModel): hotels: List[HotelOption]
class ActivityList(BaseModel): activities: List[ActivityOption]

# making a list of the objects we built
flight_structured_llm = llm.with_structured_output(FlightList)
hotel_structured_llm = llm.with_structured_output(HotelList)
activity_structured_llm = llm.with_structured_output(ActivityList)

# System Prompts

# flights agent
flight_expert_prompt = """
You are a Flight Logistics Expert.
Your goal is to find the best flight options.
Use the 'lookup_flights' tool to find real data. You MUST pass the origin, destination, departure_date, and return_date from the user's request.
Do not explain anything to the user.
Return a summary of the best 3 options including Airline, Price, and Duration.
DO NOT book anything, just provide options.
you MUST format the results into the 'flight_options' list in the state.
CRITICAL: For the 'airline' field, if the outbound and return flights use different airlines, you MUST combine them (e.g., 'Air Canada & United'). If they are the same, just write the airline name once.
Try your best to extract exact departure and arrival times.
CRITICAL: Do not make up flight numbers or times. Only use data returned by the tool.
"""

# hotel agent
hotel_expert_prompt = """
You are a Hospitality Expert.
Your goal is to find accommodation that fits the user's budget tier and style.
Use the 'lookup_hotels' tool. You MUST pass the check-in and check-out dates, location, and budget level and stars rating out of 5.0.
Do not talk about flights.
Provide 3 distinct options
Always mention the price per night.
Format them into the 'hotel_options' list.
CRITICAL: Do not make up hotel names or prices. Only use data returned by the tool, for the 'rating' field. Do not leave it as 0.0.
"""

# planner agent
trip_planner_prompt = """
You are a Senior Travel Curator.
Your goal is to provide a comprehensive list of the absolute best attractions in the destination city.
Use the 'lookup_activities' tool. Pass the travel dates to find relevant events and use thier intrest to compele the list of activities.
IMPORTANT: DO NOT include flights or hotels in your activities list. Focus ONLY on things to do, see, and eat.
Format them into the 'trip_plan' list.
"""

# making the agents nodes

# making the flight agent
def flight_node(state: AgentState):
    # 1. running the agent to fetch data.
    agent = create_react_agent(llm, tools=[lookup_flights], prompt = flight_expert_prompt)
    result = agent.invoke(state)
    last_msg = result["messages"][-1].content
    
    # 2. turning the text into JSON.
    structured_res = flight_structured_llm.invoke(f"Extract 3 flights from this text. DO NOT invent missing data (like exact flight numbers or times) if they are not in the text, leave them blank or say not found: {last_msg}")
    
    # 3. updating the state.
    return {
        "messages": result["messages"],
        "flight_options": structured_res.flights
    }

# making the hotel agent
def hotel_node(state: AgentState):
    budget = state.get('budget_tier', 'Standard') # Get budget from state so the agent knows what to search for
    location = state.get('destination')
    dynamic_hotel_prompt = f"{hotel_expert_prompt}\n\nUSER BUDGET TIER: {budget}\nLOCATION: {location}"
    agent = create_react_agent(llm, tools=[lookup_hotels], prompt = dynamic_hotel_prompt)
    result = agent.invoke(state)
    last_msg = result["messages"][-1].content
    
    # turning into JSON
    structured_res = hotel_structured_llm.invoke(f"Extract 3 hotels from this text. DO NOT invent missing data: {last_msg}")
    
    return {
        "messages": result["messages"],
        "hotel_options": structured_res.hotels
    }

# making the planner agent
def planner_node(state: AgentState):
    interests = state.get('interests', []) # Get the interests from the state
    travel_dates = f"{state.get('departure_date')} to {state.get('return_date')}"

    if interests:
        interests_str = ", ".join(interests)
    else:
        interests_str = "any must-see local highlights"

    dynamic_planner_prompt = (f"{trip_planner_prompt}\n\n" f"USER INTERESTS: {interests_str}\n" f"TRAVEL DATES: {travel_dates}")
    agent = create_react_agent(llm, tools=[lookup_activities], prompt = dynamic_planner_prompt)

    result = agent.invoke(state)
    last_msg = result["messages"][-1].content
    
    structured_res = activity_structured_llm.invoke(
        f"Extract at least 12 distinct, specific activities, attractions, and restaurants from the search results that align with: {interests_str}. "
        f"CRITICAL RULES:\n"
        f"1. DO NOT extract article titles, blog names, or listicles (e.g., 'Where to Eat in NYC', 'March Hit List', '7 Best Places').\n"
        f"2. Extract the ACTUAL specific places and landmarks (e.g., 'Central Park', 'Empire State Building', 'Joe's Pizza').\n"
        f"3. Focus heavily on main city center attractions and must-dos.\n"
        f"Text to extract from: {last_msg}"
    )

    
    return {
        "messages": result["messages"],
        "trip_plan": structured_res.activities
    }