import httpx
import os
from typing import Dict, Any
from dotenv import load_dotenv

load_dotenv()

class PerplexityService:
    def __init__(self):
        self.api_key = os.getenv("PERPLEXITY_API_KEY")
        print(f"DEBUG: API Key loaded: {self.api_key[:10] if self.api_key else 'None'}...")
        if not self.api_key:
            raise ValueError("PERPLEXITY_API_KEY not found in environment variables")
        self.base_url = "https://api.perplexity.ai/chat/completions"
        self.headers = {
            "accept": "application/json",
            "authorization": f"Bearer {self.api_key}",
            "content-type": "application/json"
        }
    
    async def query_sec(self, query: str) -> str:
        """Query Perplexity API with SEC search mode"""
        payload = {
            "model": "sonar-pro",
            #  "model": "sonar",
            "messages": [{"role": "user", "content": query}],
            "search_mode": "sec"
        }
        
        print(f"DEBUG: Making API call to {self.base_url}")
        print(f"DEBUG: Headers: {self.headers}")
        
        async with httpx.AsyncClient() as client:
            try:
                response = await client.post(
                    self.base_url,
                    headers=self.headers,
                    json=payload,
                    timeout=60.0
                )
                print(f"DEBUG: Response status: {response.status_code}")
                if response.status_code != 200:
                    print(f"DEBUG: Response text: {response.text}")
                response.raise_for_status()
                data = response.json()
                return data["choices"][0]["message"]["content"]
            except httpx.HTTPStatusError as e:
                print(f"DEBUG: HTTP Error {e.response.status_code}: {e.response.text}")
                raise
            except Exception as e:
                print(f"DEBUG: Unexpected error: {str(e)}")
                raise
    
    async def analyze_13f_holdings(self, ria_name: str, city: str = None, state: str = None) -> str:
        """Analyze 13-F holdings for the RIA"""
        location_str = f" in {city}, {state}" if city and state else f" in {city}" if city else f" in {state}" if state else ""
        
        query = f"""List the top actively managed ETFs from {ria_name}{location_str} using the SEC 13-F holdings data.

From this list, make a determination if this RIA is a good prospect for a sales person at an actively managed investment company.

Focus on:
1. Top actively managed ETF holdings
2. Portfolio composition and allocation
3. Recent purchases and changes
4. Client base and AUM
5. Investment philosophy and approach
6. Specific prospect assessment with reasoning"""
        
        return await self.query_sec(query)
    
    async def analyze_adv_brochure(self, ria_name: str, city: str = None, state: str = None) -> str:
        """Analyze ADV Part 2A brochure for the RIA"""
        location_str = f" in {city}, {state}" if city and state else f" in {city}" if city else f" in {state}" if state else ""
        
        query = f"""Analyze the ADV Part 2A brochure for {ria_name}{location_str} to assess their investment approach and client base.

Focus on:
1. Investment philosophy and strategies
2. Client base characteristics (minimums, types)
3. Fee structure and pricing
4. Services offered
5. Risk management approach
6. Whether they would be receptive to actively managed investment products

Make a determination if this RIA is a good prospect for a sales person at an actively managed investment company based on their ADV disclosures."""
        
        return await self.query_sec(query)

# Global service instance
perplexity_service = PerplexityService()

async def analyze_ria(name: str, city: str = None, state: str = None) -> Dict[str, Any]:
    """Main function to analyze RIA using both 13-F and ADV data"""
    
    # Run both analyses concurrently
    import asyncio
    
    holdings_task = perplexity_service.analyze_13f_holdings(name, city, state)
    adv_task = perplexity_service.analyze_adv_brochure(name, city, state)
    
    holdings_analysis, adv_analysis = await asyncio.gather(holdings_task, adv_task)
    
    # Combine the analyses
    combined_analysis = f"""
# RIA Lead Analysis: {name}

## 13-F Holdings Analysis
{holdings_analysis}

---

## ADV Part 2A Brochure Analysis  
{adv_analysis}

---

## Combined Assessment
Based on both the 13-F holdings data and ADV Part 2A brochure analysis, this RIA shows [prospect rating] potential as a sales lead for actively managed investment products.
"""
    
    return {
        "raw_analysis": combined_analysis,
        "structured_data": {
            "ria_name": name,
            "location": f"{city}, {state}" if city and state else city or state or "Not specified",
            "holdings_analysis": holdings_analysis,
            "adv_analysis": adv_analysis
        },
        "holdings_analysis": holdings_analysis,
        "adv_analysis": adv_analysis
    }
