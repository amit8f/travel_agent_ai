from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional, Literal
# imports the compiled LangGraph workflow from main.py
from main import app as agent_app

# Initialize the FastAPI server
api = FastAPI()

# CORS Configuration: Allows React to communicate with FastAPI
api.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Allows all origins (great for local development)
    allow_credentials=True,
    allow_methods=["*"],  # Allows all methods (POST, GET, etc.)
    allow_headers=["*"],  # Allows all headers
)

# Define the exact data we expect from the user (Frontend -> Backend)
class TripRequest(BaseModel):
    destination: str
    origin: str
    departureDate: str
    returnDate: str
    adults: int = 2
    kids: int = 0
    budgetTier: Literal["Budget", "Standard", "Luxury"] = "Standard"
    interests: List[str] = []
    specialEvent: Optional[str] = ""

# Create the Endpoint (The URL the frontend will call)
@api.post("/plan")
async def plan_trip(request: TripRequest):
    print("✅ Received data from React:", request)

    prompt = (
        f"Plan a trip to {request.destination} from {request.origin}. "
        f"Dates: {request.departureDate} to {request.returnDate}. "
        f"Group: {request.adults} Adults, {request.kids} Kids. "
        f"Budget Tier: {request.budgetTier}. "
    )
    if request.interests:
        prompt += f"Our interests are: {', '.join(request.interests)}. "
    if request.specialEvent:
        prompt += f"Please note, we are celebrating a special event: {request.specialEvent}. "

    # Set up the prompt using the data sent from the web
    initial_state = {
        "messages": [("user", prompt)],
        "destination": request.destination,
        "origin": request.origin,
        "departure_date": request.departureDate,
        "return_date": request.returnDate,
        "adults": request.adults,
        "teens": request.kids,
        "budget_tier": request.budgetTier,
        "interests": request.interests,
        "special_event": request.specialEvent,
        "flight_options": None,
        "hotel_options": None,
        "trip_plan": None,
        "is_flight_booked": False,
        "is_hotel_booked": False,
        "final_report": ""
    }
    
    # Run your LangGraph agents
    result = agent_app.invoke(initial_state)
    
    # Return the actual arrays 
    return {
        "departureDate": initial_state.get("departure_date", ""),
        "returnDate": initial_state.get("return_date", ""),
        "flights": result.get("flight_options", []),
        "hotels": result.get("hotel_options", []),
        "activities": result.get("trip_plan", []),
        "agent_log": result["messages"][-1].content # Keep the text just in case
    }