import { ChatWidget } from '../components/ChatWidget';

export default function Home() {
  return (
    <>
      <h1>A small guest house on the lagoon in Mahébourg</h1>
      <img src="/photos/veranda.jpg" alt="The veranda at sunset, facing the lagoon" width="1200" height="700" />
      <p>Six rooms, breakfast included. Popular with families from France, Réunion and the UK.</p>
      <a href="/rooms">See rooms and prices</a>
      <ChatWidget />
    </>
  );
}
