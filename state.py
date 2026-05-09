from typing import List, Optional, Literal
from pydantic import BaseModel, Field
from langgraph.graph.message import add_messages
from langgraph.graph import MessagesState
from typing import Annotated

def update_options(existing, new):
    return new

# Flight Class
class FlightOption(BaseModel):
    airline: str = Field(description="שם חברת התעופה")
    flight_number: str = Field(description="מספר הטיסה")
    departure_time: str = Field(description="זמן המראה")
    arrival_time: str = Field(description="זמן נחיתה")
    price: float = Field(description="מחיר בדולרים")

# Hotel Class
class HotelOption(BaseModel):
    name: str = Field(description="שם המלון")
    location: str = Field(description="כתובת או אזור")
    rating: float = Field(description="דירוג")
    price_per_night: float = Field(description="מחיר ללילה בדולרים")
    check_in: str = Field(description="תאריך כניסה")
    check_out: str = Field(description="תאריך יציאה")

# Activity Class
class ActivityOption(BaseModel):
    name: str = Field(description="שם האטרקציה או הפעילות")
    description: str = Field(description="תיאור קצר של הפעילות ולמה היא מומלצת")
    estimated_cost: str = Field(description="עלות משוערת או 'חינם'")


#The main agents memory
class AgentState(MessagesState):
    destination: str = Field(description="היעד המבוקש לטיול")
    origin: str = Field(default="", description="עיר המוצא (למשל תל אביב)")
    departure_date: str = Field(description="תאריך התחלה בפורמט YYYY-MM-DD") #not using date_time to ease on the agents
    return_date: str = Field(description="תאריך סיום בפורמט YYYY-MM-DD")

    adults: int = Field(default=2, description="כמות מבוגרים")
    kids: int = Field(default=0, description="כמות מתבגרים/ילדים")
    budget_tier: Literal["Budget", "Standard", "Luxury"] = Field(default="Standard", description="רמת תקציב")
    interests: List[str] = Field(default_factory=list, description="תחומי עניין (למשל: אוכל, טבע, קניות)")
    special_event: Optional[str] = Field(default="", description="אירוע מיוחד לחגוג (אם יש)")
    
    # data collected by the agents
    flight_options: Annotated[Optional[List[FlightOption]], update_options] = Field(default=None)
    hotel_options: Annotated[Optional[List[HotelOption]], update_options] = Field(default=None) 
    trip_plan: Annotated[Optional[List[ActivityOption]], update_options] = Field(default=None)
    
    # status of the actions
    is_flight_booked: bool = Field(default=False)
    is_hotel_booked: bool = Field(default=False)
    final_report: str = Field(default="")