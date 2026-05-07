import os
import subprocess

def push_to_git():
    env_path = 'backend/.env'
    if not os.path.exists(env_path):
        print("Error: .env file not found")
        return

    # 1. Read the original content
    with open(env_path, 'r') as f:
        original_content = f.read()

    # 2. Create a temporary secure version of .env
    secure_content = original_content.replace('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', 'YOUR_GROQ_API_KEY_HERE')
    
    try:
        # Write secure content
        with open(env_path, 'w') as f:
            f.write(secure_content)

        # 3. Git commands
        print("Initializing and pushing to GitHub...")
        subprocess.run(['git', 'add', '.'], check=True)
        subprocess.run(['git', 'commit', '-m', 'Initial commit: MediFlow AI CRM (Secure Build)'], check=True)
        subprocess.run(['git', 'push', '-u', 'origin', 'main', '--force'], check=True)
        print("Successfully pushed to GitHub!")

    except Exception as e:
        print(f"Error during push: {e}")
    finally:
        # 4. Restore the original .env file no matter what
        with open(env_path, 'w') as f:
            f.write(original_content)
        print("Restored local .env file.")

if __name__ == "__main__":
    push_to_git()
