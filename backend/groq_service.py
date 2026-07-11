import os
import json
from dotenv import load_dotenv
from groq import Groq

load_dotenv()

client = Groq(
    api_key=os.getenv("GROQ_API_KEY")
)


def analyze_with_groq(text):

    prompt = f"""
You are an AI assistant for a Healthcare CRM.

Extract the following information from the meeting.

Return ONLY a valid JSON object.

Format:

{{
  "hcp_name": "",
  "topic": "",
  "materials_shared": "",
  "follow_up": ""
}}

Meeting Notes:
{text}
"""

    response = client.chat.completions.create(
        model="llama-3.3-70b-versatile",
        messages=[
            {
                "role": "user",
                "content": prompt
            }
        ],
        temperature=0,
    )

    content = response.choices[0].message.content.strip()

    print("========== GROQ RESPONSE ==========")
    print(repr(content))
    print("===================================")

    # Remove markdown code blocks if Groq returns them
    content = content.replace("```json", "")
    content = content.replace("```", "")
    content = content.strip()

    try:
        return json.loads(content)

    except Exception as e:
        print("JSON Error:", e)

        return {
            "hcp_name": "",
            "topic": "",
            "materials_shared": "",
            "follow_up": ""
        }