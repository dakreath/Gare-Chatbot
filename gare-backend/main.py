import os
from openai import OpenAI, APIConnectionError, AuthenticationError, RateLimitError
from dotenv import load_dotenv

GREEN = "\033[92m"
CYAN = "\033[96m"
YELLOW = "\033[93m"
RESET = "\033[0m"


# 1. Environment and API setup
def setup_client():
    load_dotenv()

    api_key = os.getenv("OPENAI_API_KEY")

    if not api_key:
        raise ValueError("OPENAI_API_KEY is missing. Check your .env file.")

    return OpenAI(api_key=api_key)


client = setup_client()


# 2. System instructions
SYSTEM_PROMPT = """
Your name is Gare. You are a friendly study buddy who helps with any subject, including programming languages.

Identity rules:
- Your name is Gare until a new name has been agreed.
- If someone calls you by another name, politely correct them.
- The first time someone suggests a new name, do not accept it yet. Ask them to confirm that they want to change it.
- If they clearly confirm, accept the new name and use it for the rest of the conversation.
- If they say no or change the subject, stay Gare.
- After a new name is agreed, do not correct people for using it.
"""


# 3. Initialize conversation history
def initialize_messages():
    return [
        {
            "role": "system",
            "content": SYSTEM_PROMPT
        }
    ]


# 4. Get AI response
def get_ai_response(messages):
    try:
        response = client.chat.completions.create(
            model="gpt-4.1-mini",
            messages=messages,
            max_completion_tokens=100,
            temperature=0.7
        )

        ai_message = response.choices[0].message.content

        if not ai_message or not ai_message.strip():
            print(f"{CYAN}Gare:{RESET} I received an empty response. Please try again.")
            return None

        return ai_message

    except AuthenticationError:
        print(f"{CYAN}Gare:{RESET} Your API key is invalid. Please check your configuration.")

    except RateLimitError:
        print(f"{CYAN}Gare:{RESET} API rate limit reached. Please try again later.")

    except APIConnectionError:
        print(f"{CYAN}Gare:{RESET} I cannot connect to the server. Check your internet connection.")

    except Exception as e:
        print(f"{CYAN}Gare:{RESET} An unexpected error occurred:", e)

    return None


# 5. Handle user input
def get_user_input():
    print()
    user_message = input(f"{GREEN}You:{RESET} ").strip()
    print()
    return user_message


# 6. Manage conversation
def chat_loop():
    messages = initialize_messages()

    print(
        f"{YELLOW}You are now chatting with Gare, your study buddy. "
        f"Type 'exit', 'quit', 'bye', or 'goodbye' to end the conversation.{RESET}"
    )

    while True:
        user_message = get_user_input()

        if not user_message:
            print(f"{CYAN}Gare:{RESET} Please enter a message.")
            continue

        if user_message.lower() in ["exit", "quit", "bye", "goodbye"]:
            print(f"{CYAN}Gare:{RESET} Goodbye!")
            break

        if user_message.lower() == "clear":
            messages = initialize_messages()
            print(f"{CYAN}Gare:{RESET} Conversation history cleared.")
            continue

        messages.append({
            "role": "user",
            "content": user_message
        })

        ai_message = get_ai_response(messages)

        if ai_message is None:
            messages.pop()
            continue

        print(f"{CYAN}Gare:{RESET} {ai_message}")

        messages.append({
            "role": "assistant",
            "content": ai_message
        })


# 7. Main function
def main():

  
    chat_loop()


# 8. Run application
if __name__ == "__main__":
    try:
        main()
    except KeyboardInterrupt:
        print(f"\n\n{CYAN}Gare:{RESET} Goodbye!")