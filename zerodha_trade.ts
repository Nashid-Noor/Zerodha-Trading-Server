import { KiteConnect } from "kiteconnect";

const apiKey = "";
const apiSecret = "";
//const requestToken = "";   request token would come from zerodha when it authorize the user i.e. we get this token by standard OAuth flow and this token is a one time token.
let access_token=""; //access token is a long lived token and it is used to make the api calls to zerodha.

const kc = new KiteConnect({ api_key: apiKey });

export async function placeOrder(tradingsymbol: string,type: "BUY" | "SELL", quantity: number) {
  try {
    kc.setAccessToken(access_token);
    const profile = await kc.placeOrder("regular",{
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

