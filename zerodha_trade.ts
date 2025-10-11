import { KiteConnect } from "kiteconnect";

const apiKey = process.env.KITE_API_KEY!;
const apiSecret = process.env.KITE_API_SECRET!;
//const requestToken = "";   request token would come from zerodha when it authorize the user i.e. we get this token by standard OAuth flow and this token is a one time token.
let access_token=""; //access token is a long lived token and it is used to make the api calls to zerodha.

const kc = new KiteConnect({ api_key: apiKey });


// 1) Start local server to capture request_token
const server = Bun.serve({
  port: 3000,
  fetch: async (req) => {
    const url = new URL(req.url);
    if (url.pathname === "/callback") {
      const requestToken = url.searchParams.get("request_token");
      if (!requestToken) return new Response("No request_token", { status: 400 });

      // 2) Exchange for access_token
      const { access_token } = await kc.generateSession(requestToken, apiSecret);
      kc.setAccessToken(access_token);

      console.log("request_token:", requestToken);
      console.log("access_token:", access_token);
      return new Response("Login successful. You can close this tab.");
    }
    return new Response("OK");
  },
});

console.log("Callback server listening on http://localhost:3000/callback");

// 3) Open the login URL (make sure your app’s redirect URL matches)
const loginUrl = kc.getLoginURL();
console.log("Open this URL to login:", loginUrl);




export async function getProfile(){
  const profile =await kc.getProfile() //this will return the profile of the user
  return profile
}

export async function placeOrder(tradingsymbol: string,type: "BUY" | "SELL", quantity: number) {
  try {
    const placeOrderResponse = await kc.placeOrder("regular",{
        exchange:"NSE",
        tradingsymbol,
        transaction_type:type,
        quantity,
        product:"CNC",
        order_type:"MARKET"
       
    });
  } catch (err) {
    console.error(err);
  }
}



export async function getHoldings() {
  try {
    const holdings = await kc.getHoldings();
    let allHoldings=""
    holdings.map(holding=>{
      allHoldings+= ` stock: ${holding.tradingsymbol}, qty: ${holding.quantity}, currentPrice:  ${holding.last_price}`
    })
    return allHoldings
  } catch (err) {
    console.error(err);
  }
}

