/* ===== كيف تضيف مقال جديد =====
   1) انسخ كتلة {...} وألصقها في أول المصفوفة.
   2) غيّر slug (إنجليزي بدون مسافات)، title، date (YYYY-MM-DD)، tags، summary.
   3) اكتب المقال بصيغة HTML داخل content بين علامتي `backtick`.
   4) git add . && git commit -m "new post" && git push
*/
window.POSTS = [
  {
    slug: "building-geologistics",
    title: "Building GeoLogistics: my first real-time Laravel project",
    date: "2026-11-27",
    tags: ["laravel", "realtime", "postgis", "reverb"],
    summary: "How I built a logistics and fleet tracking platform on my own, and what I learned making live updates work for the first time.",
    content: `
      <p>GeoLogistics is a logistics and fleet management platform. Customers create shipments, dispatchers assign vehicles and drivers, drivers report their position and delivery progress, and everyone sees what they are allowed to see, live. I built it alone, and the part that taught me the most was real-time tracking.</p>
      <p><img src="assets/geologistics/dashboard.png" alt="GeoLogistics dashboard with the live fleet map"></p>

      <h3>What the system does</h3>
      <ul>
        <li><strong>Four roles:</strong> admin, dispatcher, driver and customer, each with their own navigation and permissions (policies plus role middleware).</li>
        <li><strong>Shipments:</strong> unique tracking numbers, a status workflow (pending, assigned, picked up, in transit, delivered or cancelled) with full history, pricing and estimated arrival, items, payments, ratings and proof of delivery.</li>
        <li><strong>Fleet:</strong> vehicles, drivers, assignments, and a "suggest vehicle" feature for dispatching.</li>
        <li><strong>Geospatial:</strong> PostgreSQL with PostGIS to store locations and geofences, and events when a vehicle enters or leaves a zone.</li>
        <li><strong>API:</strong> a Sanctum-secured REST API with rate limiting, audit logs, a public tracking endpoint and generated documentation with Scramble.</li>
      </ul>
      <p><img src="assets/geologistics/shipment.png" alt="Shipment details with the route and live vehicle position"></p>

      <h3>Architecture in short</h3>
      <p>Controllers stay thin. The business rules live in services: dispatching, pricing, geofencing, routing and audit logging. Observers react to model changes, events and listeners handle geofence transitions, and the web interface is built with Livewire and Tailwind. I used AI tools to help with the UI design, while the back-end, data model, API and real-time layer are my own work.</p>

      <h3>The biggest challenge: real-time</h3>
      <p>I had never built anything real-time before. A page that updates by itself, without a refresh, felt like magic until I had to make it work. I used <strong>Laravel Reverb</strong> as the WebSocket server, <strong>Laravel Echo</strong> and <strong>Pusher JS</strong> on the client.</p>
      <p>The flow is simple on paper. The driver's app sends its position to the API, the server stores it and fires an event, and every authorized dashboard receives it over a WebSocket and moves the marker.</p>
      <pre><code>// Event, broadcast on private channels
public function broadcastOn(): array
{
    return [
        new PrivateChannel('vehicle.' . $this->vehicle->id),
        new PrivateChannel('fleet'),
    ];
}

public function broadcastAs(): string
{
    return 'location.updated';
}</code></pre>
      <pre><code>// Client
window.Echo.private('fleet')
    .listen('.location.updated', (e) =&gt; moveMarker(e));</code></pre>
      <p>Making it actually work was harder than that. Some of what I ran into:</p>
      <ul>
        <li><strong>Several processes at once.</strong> The web server, the Reverb server, the queue worker and Vite all have to run together, and when one is missing nothing tells you why the map is silent.</li>
        <li><strong>Authorization.</strong> Live data is sensitive. I made every channel private and wrote the rules in <code>channels.php</code>: admins and dispatchers see the whole fleet, a driver only sees the vehicle assigned to them, and a customer only sees a vehicle while they have an active shipment on it.</li>
        <li><strong>What gets broadcast.</strong> I control the payload by hand with <code>broadcastWith()</code> so the event never leaks more than the map needs.</li>
        <li><strong>Subscriptions on the page.</strong> Channels have to be joined and left properly as pages change, otherwise listeners pile up and markers jump around.</li>
      </ul>
      <p><img src="assets/geologistics/tracking.png" alt="Live fleet map with vehicle list and status filters"></p>

      <h3>What I learned</h3>
      <p>Real-time is mostly about the plumbing around the feature: configuration, queues, channel authorization and debugging something you can't easily see. I made many mistakes, and each one taught me something I now use in every project. I also learned to keep business logic out of controllers, and to treat permissions as a design decision from day one instead of a patch.</p>
      <p>The code is on <a href="https://github.com/Bashar747/geologistics" target="_blank" rel="noopener">GitHub</a>, including the full API documentation.</p>`
  },
  {
    slug: "hello-world",
    title: "Hello World: my journey into Laravel",
    date: "2026-10-09",
    tags: ["laravel", "journey"],
    summary: "Why I chose backend development and what I learned in my first training project.",
    content: `
      <p>This is a sample post. Replace it with your own content.</p>
      <h3>Example code</h3>
      <pre><code>Route::get('/hello', fn () => 'Hello, Laravel!');</code></pre>
      <p>You can use any HTML here: lists, images, links, and code blocks.</p>`
  }
];
