import { addSubscription } from "../../../../lib/push-notification";



export async function POST(req) {
  try {
    const sub = await req.json();
    addSubscription(sub);
    return Response.json({success: true});
  } catch(e) {
    return Response.json({error: e.message}, {status: 500});
  }
}
