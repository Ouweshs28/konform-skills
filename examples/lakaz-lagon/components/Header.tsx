export function Header() {
  return (
    <header>
      <a href="/">Lakaz Lagon</a>
      <nav aria-label="Main">
        <a href="/rooms">Rooms and prices</a>
        <a href="/careers">Work with us</a>
      </nav>
      <nav aria-label="Language">
        <a href="/en"><img src="/flags/gb.svg" alt="English" width="24" height="16" /></a>
        <a href="/fr"><img src="/flags/fr.svg" alt="Français" width="24" height="16" /></a>
        <a href="/mfe"><img src="/flags/mu.svg" alt="Kreol Morisien" width="24" height="16" /></a>
      </nav>
    </header>
  );
}
