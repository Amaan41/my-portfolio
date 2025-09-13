#!/usr/bin/env python3
"""
Portfolio Backend API Test Suite
Tests all portfolio API endpoints for functionality and data integrity
"""

import requests
import json
import sys
from datetime import datetime
from typing import Dict, Any, List

# Use the production URL from frontend/.env
BASE_URL = "https://portfolio-amaan.preview.emergentagent.com/api"

class PortfolioAPITester:
    def __init__(self):
        self.base_url = BASE_URL
        self.session = requests.Session()
        self.test_results = []
        
    def log_test(self, test_name: str, success: bool, message: str, data: Any = None):
        """Log test results"""
        result = {
            "test": test_name,
            "success": success,
            "message": message,
            "timestamp": datetime.now().isoformat(),
            "data": data
        }
        self.test_results.append(result)
        status = "✅ PASS" if success else "❌ FAIL"
        print(f"{status} {test_name}: {message}")
        if not success and data:
            print(f"   Error details: {data}")
    
    def test_health_check(self):
        """Test GET /api/ endpoint"""
        try:
            response = self.session.get(f"{self.base_url}/")
            
            if response.status_code == 200:
                data = response.json()
                if "message" in data and "Portfolio API is running" in data["message"]:
                    self.log_test("Health Check", True, "API is running correctly")
                    return True
                else:
                    self.log_test("Health Check", False, f"Unexpected response format: {data}")
                    return False
            else:
                self.log_test("Health Check", False, f"HTTP {response.status_code}: {response.text}")
                return False
                
        except Exception as e:
            self.log_test("Health Check", False, f"Connection error: {str(e)}")
            return False
    
    def test_personal_info(self):
        """Test GET /api/personal-info endpoint"""
        try:
            response = self.session.get(f"{self.base_url}/personal-info")
            
            if response.status_code == 200:
                data = response.json()
                
                # Verify required fields
                required_fields = ["name", "title", "email", "headshot", "resume", "social", "instagram"]
                missing_fields = [field for field in required_fields if field not in data]
                
                if missing_fields:
                    self.log_test("Personal Info", False, f"Missing fields: {missing_fields}", data)
                    return False
                
                # Verify specific content
                if data["name"] != "Amaan Ahmed":
                    self.log_test("Personal Info", False, f"Expected name 'Amaan Ahmed', got '{data['name']}'")
                    return False
                
                if data["email"] != "amaanahmed.4104@gmail.com":
                    self.log_test("Personal Info", False, f"Expected email 'amaanahmed.4104@gmail.com', got '{data['email']}'")
                    return False
                
                # Verify social links structure
                if not isinstance(data["social"], dict) or "linkedin" not in data["social"]:
                    self.log_test("Personal Info", False, "Social links structure invalid")
                    return False
                
                self.log_test("Personal Info", True, "Personal information retrieved correctly")
                return True
                
            else:
                self.log_test("Personal Info", False, f"HTTP {response.status_code}: {response.text}")
                return False
                
        except Exception as e:
            self.log_test("Personal Info", False, f"Error: {str(e)}")
            return False
    
    def test_work_experience(self):
        """Test GET /api/work-experience endpoint"""
        try:
            response = self.session.get(f"{self.base_url}/work-experience")
            
            if response.status_code == 200:
                data = response.json()
                
                if not isinstance(data, list):
                    self.log_test("Work Experience", False, "Response should be a list")
                    return False
                
                if len(data) != 3:
                    self.log_test("Work Experience", False, f"Expected 3 work experiences, got {len(data)}")
                    return False
                
                # Verify required fields in each experience
                required_fields = ["title", "company", "period", "description", "achievements"]
                for i, exp in enumerate(data):
                    missing_fields = [field for field in required_fields if field not in exp]
                    if missing_fields:
                        self.log_test("Work Experience", False, f"Experience {i+1} missing fields: {missing_fields}")
                        return False
                
                # Verify specific content - check for freelance work
                freelance_found = any("Freelance" in exp["title"] and "July 2025 - Present" in exp["period"] 
                                    for exp in data)
                if not freelance_found:
                    self.log_test("Work Experience", False, "Expected freelance work with 'July 2025 - Present' period not found")
                    return False
                
                self.log_test("Work Experience", True, f"Work experience retrieved correctly ({len(data)} entries)")
                return True
                
            else:
                self.log_test("Work Experience", False, f"HTTP {response.status_code}: {response.text}")
                return False
                
        except Exception as e:
            self.log_test("Work Experience", False, f"Error: {str(e)}")
            return False
    
    def test_projects(self):
        """Test GET /api/projects endpoint"""
        try:
            response = self.session.get(f"{self.base_url}/projects")
            
            if response.status_code == 200:
                data = response.json()
                
                if not isinstance(data, list):
                    self.log_test("Projects", False, "Response should be a list")
                    return False
                
                if len(data) != 6:
                    self.log_test("Projects", False, f"Expected 6 projects, got {len(data)}")
                    return False
                
                # Verify required fields in each project
                required_fields = ["title", "description", "technologies"]
                for i, project in enumerate(data):
                    missing_fields = [field for field in required_fields if field not in project]
                    if missing_fields:
                        self.log_test("Projects", False, f"Project {i+1} missing fields: {missing_fields}")
                        return False
                
                # Verify n8n automation demo project exists
                n8n_project = next((p for p in data if "n8n" in p["title"]), None)
                if not n8n_project:
                    self.log_test("Projects", False, "n8n automation demo project not found")
                    return False
                
                # Verify GitHub links for projects that should have them
                github_projects = [p for p in data if p.get("github")]
                if len(github_projects) < 5:
                    self.log_test("Projects", False, f"Expected at least 5 projects with GitHub links, got {len(github_projects)}")
                    return False
                
                self.log_test("Projects", True, f"Projects retrieved correctly ({len(data)} projects)")
                return True
                
            else:
                self.log_test("Projects", False, f"HTTP {response.status_code}: {response.text}")
                return False
                
        except Exception as e:
            self.log_test("Projects", False, f"Error: {str(e)}")
            return False
    
    def test_skills(self):
        """Test GET /api/skills endpoint"""
        try:
            response = self.session.get(f"{self.base_url}/skills")
            
            if response.status_code == 200:
                data = response.json()
                
                # Verify required skill categories
                required_categories = ["programming", "frameworks", "tools", "databases", "cloud"]
                missing_categories = [cat for cat in required_categories if cat not in data]
                
                if missing_categories:
                    self.log_test("Skills", False, f"Missing skill categories: {missing_categories}")
                    return False
                
                # Verify each category has skills with proper structure
                for category in required_categories:
                    skills = data[category]
                    if not isinstance(skills, list) or len(skills) == 0:
                        self.log_test("Skills", False, f"Category '{category}' should be a non-empty list")
                        return False
                    
                    # Check skill structure
                    for skill in skills:
                        if not isinstance(skill, dict) or "name" not in skill or "level" not in skill:
                            self.log_test("Skills", False, f"Invalid skill structure in '{category}' category")
                            return False
                
                # Verify specific skills exist
                programming_skills = [s["name"] for s in data["programming"]]
                if "Python" not in programming_skills:
                    self.log_test("Skills", False, "Python not found in programming skills")
                    return False
                
                tools_skills = [s["name"] for s in data["tools"]]
                if "n8n" not in tools_skills:
                    self.log_test("Skills", False, "n8n not found in tools skills")
                    return False
                
                self.log_test("Skills", True, "Skills data retrieved and structured correctly")
                return True
                
            else:
                self.log_test("Skills", False, f"HTTP {response.status_code}: {response.text}")
                return False
                
        except Exception as e:
            self.log_test("Skills", False, f"Error: {str(e)}")
            return False
    
    def test_about(self):
        """Test GET /api/about endpoint"""
        try:
            response = self.session.get(f"{self.base_url}/about")
            
            if response.status_code == 200:
                data = response.json()
                
                # Verify required fields
                required_fields = ["bio", "highlights"]
                missing_fields = [field for field in required_fields if field not in data]
                
                if missing_fields:
                    self.log_test("About", False, f"Missing fields: {missing_fields}")
                    return False
                
                # Verify bio content
                if not isinstance(data["bio"], str) or len(data["bio"]) < 100:
                    self.log_test("About", False, "Bio should be a substantial text")
                    return False
                
                # Verify highlights structure
                if not isinstance(data["highlights"], list) or len(data["highlights"]) == 0:
                    self.log_test("About", False, "Highlights should be a non-empty list")
                    return False
                
                for highlight in data["highlights"]:
                    if not isinstance(highlight, dict) or "number" not in highlight or "label" not in highlight:
                        self.log_test("About", False, "Invalid highlight structure")
                        return False
                
                self.log_test("About", True, "About information retrieved correctly")
                return True
                
            else:
                self.log_test("About", False, f"HTTP {response.status_code}: {response.text}")
                return False
                
        except Exception as e:
            self.log_test("About", False, f"Error: {str(e)}")
            return False
    
    def test_contact_form(self):
        """Test POST /api/contact endpoint"""
        try:
            # Sample contact form data
            contact_data = {
                "name": "John Smith",
                "email": "john.smith@example.com",
                "subject": "Portfolio Inquiry",
                "message": "Hi Amaan, I'm interested in discussing a potential automation project. Your n8n expertise looks impressive and I'd like to explore how we could work together on streamlining our business processes."
            }
            
            response = self.session.post(
                f"{self.base_url}/contact",
                json=contact_data,
                headers={"Content-Type": "application/json"}
            )
            
            if response.status_code == 200:
                data = response.json()
                
                # Verify response contains the submitted data
                required_fields = ["name", "email", "subject", "message", "submitted_at", "status"]
                missing_fields = [field for field in required_fields if field not in data]
                
                if missing_fields:
                    self.log_test("Contact Form", False, f"Response missing fields: {missing_fields}")
                    return False
                
                # Verify data integrity
                if data["name"] != contact_data["name"]:
                    self.log_test("Contact Form", False, "Name mismatch in response")
                    return False
                
                if data["email"] != contact_data["email"]:
                    self.log_test("Contact Form", False, "Email mismatch in response")
                    return False
                
                if data["status"] != "new":
                    self.log_test("Contact Form", False, f"Expected status 'new', got '{data['status']}'")
                    return False
                
                self.log_test("Contact Form", True, "Contact form submission successful")
                return True
                
            else:
                self.log_test("Contact Form", False, f"HTTP {response.status_code}: {response.text}")
                return False
                
        except Exception as e:
            self.log_test("Contact Form", False, f"Error: {str(e)}")
            return False
    
    def run_all_tests(self):
        """Run all API tests"""
        print(f"🚀 Starting Portfolio API Tests")
        print(f"📍 Base URL: {self.base_url}")
        print("=" * 60)
        
        tests = [
            ("Health Check", self.test_health_check),
            ("Personal Info", self.test_personal_info),
            ("Work Experience", self.test_work_experience),
            ("Projects", self.test_projects),
            ("Skills", self.test_skills),
            ("About", self.test_about),
            ("Contact Form", self.test_contact_form)
        ]
        
        passed = 0
        total = len(tests)
        
        for test_name, test_func in tests:
            print(f"\n🧪 Running {test_name} test...")
            if test_func():
                passed += 1
        
        print("\n" + "=" * 60)
        print(f"📊 Test Results: {passed}/{total} tests passed")
        
        if passed == total:
            print("🎉 All tests passed! Portfolio API is working correctly.")
            return True
        else:
            print(f"⚠️  {total - passed} test(s) failed. Check the details above.")
            return False
    
    def get_summary(self):
        """Get test summary"""
        passed = sum(1 for result in self.test_results if result["success"])
        total = len(self.test_results)
        
        summary = {
            "total_tests": total,
            "passed": passed,
            "failed": total - passed,
            "success_rate": (passed / total * 100) if total > 0 else 0,
            "results": self.test_results
        }
        
        return summary

def main():
    """Main test execution"""
    tester = PortfolioAPITester()
    
    print("Portfolio Backend API Test Suite")
    print("=" * 50)
    
    success = tester.run_all_tests()
    
    # Print detailed summary
    summary = tester.get_summary()
    print(f"\n📈 Success Rate: {summary['success_rate']:.1f}%")
    
    # Exit with appropriate code
    sys.exit(0 if success else 1)

if __name__ == "__main__":
    main()