import streamlit as st
import requests

# page configiration
st.set_page_config(page_title="AI Travel Agent", page_icon="✈️", layout="wide")

st.title("✈️ Your Personal AI Travel Agent")
st.markdown("Tell us where you want to go, and our AI agents will plan the perfect trip for you!")

# the form to fill
with st.container():
    st.header("Trip Details")
    with st.form("trip_form"):

        # left is the departure city the right is the destination
        col1, col2 = st.columns(2)
        with col1:
            origin = st.text_input("Departure City", placeholder="e.g. Tel Aviv")
        with col2:
            destination = st.text_input("Destination", placeholder="e.g. New York")   

        # Dates
        col3, col4 = st.columns(2)
        with col3:
            departure_date = st.date_input("Departure", value=None , format="DD/MM/YYYY")
        with col4:
            return_date = st.date_input("Return", value=None , format="DD/MM/YYYY")
        
        # Passangers formation and budget
        col_adults, col_teens, col_budget, col_event = st.columns([1, 1, 4, 3])
        with col_adults:
            adults = st.number_input("Adults", min_value=0, value=0)
        with col_teens:
            teens = st.number_input("Kids/Teens", min_value=0, value=0)
        with col_budget:
            # הוספתי הרבה יותר רווחים ( ) כדי למתוח את הכפתורים למקסימום
            budget_raw = st.segmented_control(
                "Budget Tier", 
                options=[
                    "     Budget     ", 
                    "     Standard     ", 
                    "     Luxury     "
                ], 
                selection_mode="single",
                default="     Standard     "
            )
            budget_tier = budget_raw.strip() if budget_raw else None
        with col_event:
            special_event = st.text_input("Special Event (Optional)", placeholder="e.g. Honeymoon")
        
        # grid checkpoints for interests
        st.write("**Interests**")
        #the options:
        interest_options = {
            "🍽️ Michelin": "Michelin restaurants",
            "🎨 Modern Art": "Modern Art",
            "🛍️ Shopping": "Shopping",
            "🏛️ History": "History",
            "🌲 Nature": "Nature",
            "🍹 Nightlife": "Nightlife",
            "⚽ Sports": "Sports",
            "🍲 Authentic Restaurants": "Authentic Restaurants",
            "🎢 Theme Parks": "Amusement parks",
            "🏖️ Beach": "Beach"
        }
        
        selected_interests = []

        int_cols = st.columns(5)

        #setting the checkboxex in the columns.
        for i, (label, real_value) in enumerate(interest_options.items()):
            col_index = i % 5
            with int_cols[col_index]:
                if st.checkbox(label):
                    selected_interests.append(real_value)
        
        st.write("") 
        
        
        # submit button
        submitted = st.form_submit_button("✨ Plan My Trip", type="primary", use_container_width=True)

# when pressing the button:
if submitted:
    if not destination or not origin:
        st.error("Please fill in both Destination and Origin.")
    elif adults == 0 and teens == 0:
        st.error("Please add at least 1 traveler (Adult or Kid).")
    elif not departure_date or not return_date:
         st.error("Please select both Departure and Return dates.")
    else:
        with st.spinner("Our AI agents are searching for flights, hotels, and activities..."):
        
            payload = {
                "destination": destination,
                "origin": origin,
                "departure_date": str(departure_date),
                "return_date": str(return_date),
                "adults": adults,
                "teens": teens,
                "budget_tier": budget_tier,
                "interests": selected_interests,
                "special_event": special_event
            }
        
            try:
                # sending the request to fastAPI
                response = requests.post("http://127.0.0.1:8000/plan_trip", json=payload)
                response.raise_for_status()
                result = response.json()
            
                data = result.get("data", {})
                flights = data.get("flights", [])
                hotels = data.get("hotels", [])
                activities = data.get("activities", [])
            
                st.balloons()
                st.success(f"Trip to {result.get('destination')} planned successfully! 🎉")
            
                # showing the results
            
                st.header("✈️ Flight Options")
                if flights:
                    for f in flights:
                        st.info(f"**{f.get('airline')}** ({f.get('flight_number', 'N/A')}) | Departure: {f.get('departure_time')} | Price: ${f.get('price')}")
                else:
                    st.write("No flights found.")
                
                st.header("🏨 Hotel Recommendations")
                if hotels:
                    for h in hotels:
                        st.success(f"**{h.get('name')}** | ⭐ {h.get('rating')} Stars | Price: ${h.get('price_per_night')}/night\n\nLocation: {h.get('location')}")
                else:
                    st.write("No hotels found.")
                
                st.header("🎡 Top Activities")
                if activities:
                    for a in activities:
                        st.warning(f"**{a.get('name')}**\n\n{a.get('description')}\n\n*Estimated Cost: {a.get('estimated_cost')}*")
                else:
                    st.write("No activities found.")
                
            except Exception as e:
                st.error(f"An error occurred: {e}")
                st.write("Please make sure your FastAPI backend is running!")