from langgraph.graph import StateGraph, START, END
from state import AgentState
from agents import flight_node, hotel_node, planner_node
from state import AgentState
from langchain_core.messages import HumanMessage
import os
os.environ["GRPC_DNS_RESOLVER"] = "native"
os.environ["LANGCHAIN_TRACING_V2"] = "false"

# making the graph using its memory
workflow = StateGraph(AgentState)

# adding the nodes (the agents)
# every agents gets his name and functions(from agents.py)
workflow.add_node("flight_expert", flight_node)
workflow.add_node("hotel_expert", hotel_node)
workflow.add_node("trip_planner", planner_node)

# the order they will run
# start -> flight -> hotel -> planner -> end
workflow.add_edge(START, "flight_expert")
workflow.add_edge("flight_expert", "hotel_expert")
workflow.add_edge("hotel_expert", "trip_planner")
workflow.add_edge("trip_planner", END)

# 4. compiling the graph to code that runs.
app = workflow.compile()

# only checking to make sure its running
if __name__ == "__main__":
    print("Starting Travel Agent with Gemini...")
    
    # the trip information
    dest = "London"

    start_message = HumanMessage(
        content=f"Please plan a trip to {dest}. Check flights, hotels, and activities."
    )
    # place holders for now
    initial_state = {
    "messages": [("user", "Plan a 5-day trip to London for me. I am flying from Tel Aviv.")]
}
    
    # running the graph
    result = app.invoke(initial_state)
    
    # printing the results
    print("\n" + "="*50)
    print(f"✈️🏨🎡 --- {dest} FULL TRIP PLAN --- 🎡🏨✈️")
    print("="*50)
    for msg in result["messages"]:
        if msg.type == "ai" and msg.content:
            print("\n" + msg.content)
            print("-" * 40)