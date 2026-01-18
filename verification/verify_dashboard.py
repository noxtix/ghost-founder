
from playwright.sync_api import Page, expect, sync_playwright
import time

def verify_dashboard(page: Page):
    # Go to localhost
    page.goto("http://localhost:3000")

    # Wait for the dashboard to load (checking for Health Score)
    # Use exact=True or get_by_role to be specific
    expect(page.get_by_role("heading", name="Ghost Founder")).to_be_visible(timeout=10000)
    expect(page.get_by_text("Compliance Radar")).to_be_visible()

    # Check if Health Score is visible (it might be 100% or something else depending on mock)
    # The text includes '%' so we look for that.
    expect(page.locator("text=%")).to_be_visible()

    # Check Deadline Engine
    expect(page.get_by_text("Deadline Engine")).to_be_visible()

    # Check Document Vault
    expect(page.get_by_text("Automated Document Vault")).to_be_visible()

    # Take a screenshot
    page.screenshot(path="verification/dashboard.png", full_page=True)
    print("Screenshot taken at verification/dashboard.png")

if __name__ == "__main__":
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        page = browser.new_page()
        try:
            verify_dashboard(page)
        except Exception as e:
            print(f"Error: {e}")
        finally:
            browser.close()
