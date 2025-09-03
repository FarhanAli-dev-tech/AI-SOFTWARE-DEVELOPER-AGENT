import { useEffect } from "react";
import Vapi from "@vapi-ai/web";

export default function App() {
  useEffect(() => {
    const client = new Vapi({
      apiKey: "YOUR_PUBLIC_API_KEY",
    });

    client.createWidget({
      agentId: "YOUR_AGENT_ID",
      position: "bottom-right",
      theme: "dark",
      title: "AI Software Developer",
    });
  }, []);

  return (
    <div>
      <h1>Welcome to My Web App</h1>
      <p>Click the voice widget to talk to your AI Developer Assistant.</p>
    </div>
  );
}
