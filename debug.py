import os
from dotenv import load_dotenv
from google import genai

load_dotenv()
api_key = os.getenv("GOOGLE_API_KEY")
client = genai.Client(api_key=api_key)

print("🔍 Fetching raw model list...")

try:
    # מדפיסים את השמות של כל המודלים שגוגל מחזירה
    models = client.models.list()
    for m in models:
        print(f"📍 {m.name}")
            
except Exception as e:
    print(f"❌ Failed: {e}")

print("\n--- DEBUG COMPLETE ---")