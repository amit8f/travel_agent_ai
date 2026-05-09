import os
from dotenv import load_dotenv
import requests

# טעינת המפתח
load_dotenv()
api_key = os.getenv("GOOGLE_API_KEY")

if not api_key:
    print("❌ Error: Could not find GOOGLE_API_KEY in .env file.")
else:
    print(f"🔑 Testing API Key ending in: ...{api_key[-4:]}")
    
    # שליחת בקשה ישירה לגוגל לקבלת רשימת המודלים
    url = f"https://generativelanguage.googleapis.com/v1beta/models?key={api_key}"
    
    try:
        response = requests.get(url)
        
        if response.status_code == 200:
            data = response.json()
            print("\n✅ SUCCESS! Here are your available models:")
            print("-" * 40)
            
            found_any = False
            for model in data.get('models', []):
                # מסננים רק מודלים שיודעים לייצר טקסט (generateContent)
                if 'generateContent' in model.get('supportedGenerationMethods', []):
                    # מדפיסים את השם הנקי (בלי models/)
                    clean_name = model['name'].replace('models/', '')
                    print(f" • {clean_name}")
                    found_any = True
            
            if not found_any:
                print("⚠️ No text-generation models found. Check API Key permissions.")
                
        else:
            print(f"\n❌ Error from Google (Code {response.status_code}):")
            print(response.text)
            
    except Exception as e:
        print(f"\n❌ Connection failed: {e}")