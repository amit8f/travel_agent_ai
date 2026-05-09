from langchain_community.tools import TavilySearchResults
from langchain_core.tools import tool
import os
from dotenv import load_dotenv
from serpapi import GoogleSearch

# load the  from the env
load_dotenv()

# configuring the search templates
search_tool = TavilySearchResults(max_results=3)

@tool
def lookup_flights(origin: str, destination: str, departure_date: str, return_date: str) -> str:
    """
    Search for flights between two cities on specific dates. 
    Returns airlines, prices, flight numbers and flight duration in USD.
    """

    params = {
        "engine": "google_flights",
        "departure_id": origin,
        "arrival_id": destination,
        "outbound_date": departure_date,
        "return_date": return_date,
        "currency": "USD",
        "hl": "en",
        "api_key": os.getenv("SERPAPI_API_KEY")
    }
    try:
        search = GoogleSearch(params)
        results = search.get_dict()
        
        # Grab the "best flights" section from Google Flights
        best_flights = results.get("best_flights", [])[:3]
        
        if not best_flights:
            return "No flights found. The AI should try using major airport codes (like JFK, LHR, TLV) instead of city names if it fails."
            
        formatted_results = []
        for idx, flight in enumerate(best_flights):
            price = flight.get("price", "Unknown")
            flights_info = flight.get("flights", [])
            
            # Extract Outbound flight details
            outbound = flights_info[0] if len(flights_info) > 0 else {}
            # Extract Return flight details (if it's a round trip)
            return_flight = flights_info[1] if len(flights_info) > 1 else {}
            
            flight_str = f"Option {idx + 1} - Total Price: ${price}\n"
            
            if outbound:
                airline = outbound.get('airline', 'Unknown Airline')
                f_num = outbound.get('flight_number', 'Unknown')
                dep_time = outbound.get('departure_airport', {}).get('time', 'Unknown')
                arr_time = outbound.get('arrival_airport', {}).get('time', 'Unknown')
                flight_str += f"  [OUTBOUND]: Airline: {airline}, Flight: {f_num}, Departs: {dep_time}, Arrives: {arr_time}\n"
                
            if return_flight:
                airline = return_flight.get('airline', 'Unknown Airline')
                f_num = return_flight.get('flight_number', 'Unknown')
                dep_time = return_flight.get('departure_airport', {}).get('time', 'Unknown')
                arr_time = return_flight.get('arrival_airport', {}).get('time', 'Unknown')
                flight_str += f"  [RETURN]: Airline: {airline}, Flight: {f_num}, Departs: {dep_time}, Arrives: {arr_time}\n"
                
            formatted_results.append(flight_str)
            
        return "\n\n".join(formatted_results)
        
    except Exception as e:
        return f"Error searching flights: {str(e)}"

@tool
def lookup_hotels(location: str, check_in: str, check_out: str, budget_level: str) -> str:
    """
    Search for hotels for specific dates. 'budget_level' MUST be one of: 'budget', 'standard', or 'luxury'.
    Returns exact prices per night and ratings using Google Hotels.
    """

    search_query = f"top rated {budget_level} hotels in central {location} downtown"
    
    params = {
        "engine": "google_hotels",
        "q": location,
        "check_in_date": check_in,
        "check_out_date": check_out,
        "currency": "USD",
        "hl": "en",
        "api_key": os.getenv("SERPAPI_API_KEY")
    }
    
    try:
        search = GoogleSearch(params)
        results = search.get_dict()
        
        # Grab the list of hotels from the JSON
        properties = results.get("properties", [])
        
        if not properties:
            return "No hotels found for these dates."
            
        formatted_results = []
        # We grab the top 5 and let the AI pick the best 3 based on the user's budget tier
        for idx, hotel in enumerate(properties[:5]):
            name = hotel.get("name", "Unknown")
            # SerpApi nests the price a bit
            price = hotel.get("rate_per_night", {}).get("lowest", "Unknown")
            rating = hotel.get("overall_rating", 0.0)
            
            hotel_str = f"Hotel {idx + 1}: {name} | Price per night: ${price} | Rating: {rating} stars"
            formatted_results.append(hotel_str)
            
        return "\n".join(formatted_results)
        
    except Exception as e:
        return f"Error searching hotels: {str(e)}"

@tool
def lookup_activities(location: str, travel_dates: str, interest: str) -> str:
    """
    Search for activities and events happening during the travel dates based on specific user interests.
    """
    query = f"best things to do and events in {location} during {travel_dates} specifically for: {interest}"
    try:
        results = search_tool.invoke(query)
        return str(results)
    except Exception as e:
        return f"Error searching activities: {str(e)}"

ALL_TOOLS = [lookup_flights, lookup_hotels, lookup_activities]

# self check
if __name__ == "__main__":
    print("Testing tools...")
    try:
        print("Tools imported successfully!")
    except Exception as e:
        print(f"Error: {e}")