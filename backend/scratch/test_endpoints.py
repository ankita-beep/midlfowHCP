import requests

BASE_URL = "http://127.0.0.1:8000"

def test_endpoint(path, method="GET", json=None):
    url = f"{BASE_URL}{path}"
    print(f"Testing {method} {url}...")
    try:
        if method == "GET":
            response = requests.get(url)
        elif method == "POST":
            response = requests.post(url, json=json)
        print(f"Status: {response.status_code}")
        print(f"Response: {response.json()}")
        return response
    except Exception as e:
        print(f"Failed: {e}")
        return None

print("--- Testing MediFlow CRM Endpoints ---")
test_endpoint("/")
test_endpoint("/interactions")
test_endpoint("/appointments")
test_endpoint("/brochures")

# Test AI Chat
print("\n--- Testing AI Chat ---")
test_endpoint("/ai/chat", method="POST", json={
    "message": "Can you help me log a call with Dr. Smith?"
})
