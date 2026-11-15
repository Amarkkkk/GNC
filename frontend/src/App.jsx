import { useState } from 'react'
import SchoolMap from './components/map/SchoolMap'
import OutdoorMap from './components/map/OutdoorMap'
import SearchBar from './components/general/SearchBar'
import { mapNodes, mapEdges } from './data/mapData'
import {dijkstra} from './utils/dijkstra'
import {checkGeofence} from './utils/geofens'
import useLiveLocation from './hooks/useLiveLocation'
import './App.css'

// temporary home boundary
const GEOFENCE_RADIUS = 40; // meters



function App() {
  // default starting location
  const [startNode] = useState("N1");

  // selected destination node
  const [destination, setDestination] = useState(null);

  // calculated route from start to destination
  const [route, setRoute] = useState(null);

  // coordinates when user clicks on the map
  const [coordinates, setCoordinates] = useState({
    x: 0,
    y: 0
  });

  // live GPS location
  const {location, error} = useLiveLocation();

  // retreive home location
  const [home , setHome] = useState(() => {
    try {
      return JSON.parse(
        localStorage.getItem("homeLocation")
      );
    } catch (error) {
      return null;
    }
  });

  const activeLocation = location;

    // geofence detection
  const status = checkGeofence(activeLocation, home, GEOFENCE_RADIUS);

  const isInside = status === "inside"
  //register home location
  function setHomeLocation() {
    if (!location) {
      alert("Current location is not available.");
      return;
    }
    const homeData = {
      lat: location.lat,
      lng: location.lng
    };

    localStorage.setItem(
      "homeLocation",
      JSON.stringify(homeData)
    );
    setHome(homeData);
  }
  // Set home location using the draggable map marker

  // remove registered home
  function clearHomeocation(){
    localStorage.removeItem("homeLocation");
    setHome(null);
  }

// return to actual gps broswer
function useRealGPS(){
  setSimulateMode(false);
  setSimulatedLocation(null);
}

  // search result selection
  function handleDestinationSelect(node) {
    setDestination(node);

    // calculate shortest route
    const result = dijkstra(mapNodes, mapEdges, startNode, node.id);

    setRoute(result ? result.path : null);
  }

  //start voic-guided naav
  function startNavigation(){
    if(!route){
      alert("Please select a destination first.");
      return;
    }

    if(!("speechSynthesis" in window)){
      alert("Voice support is not available in this browser");
      return;
    }

    window.speechSynthesis.cancel();

    const instructions = [
      `Navigation started. Your destination is ${destination.name}.`,
      `Your route contains ${route.length} navigation points.`,
      "Follow the highlighted blue path."
    ];

    const message = new SpeechSynthesisUtterance(
      instructions.join(" ")
    );

    message.lang = "en-PH";
    message.rate = 0.9;

    window.speechSynthesis.speak(message);
  }
  // stop voice instructions
  function stopNavigation(){
    window.speechSynthesis.cancel();
  }

  //capture click map
  function handleMapClick(point){
    setCoordinates(point);
    console.log("Selected map coordinates:", point);
  }

  return (
    <div className="app-container">
      <header>
        <h1>SGNC SCHOOL MAP</h1>
        <p> School navigation prototype</p>
      </header>

      {/* GPS CONTROL PANEL */}
        <section className = "gps-panel">
          <h2>GPS Control Panel</h2>
          <p>
            GPS Status: {" "}
            {location ? "Connected" : "Waiting for GPS signal..."}
          </p>

          {location && (
            <>
              <p> 
                Latitude: {location.lat.toFixed(6)}
              </p>

              <p>
                Longitude: {location.lng.toFixed(6)}
              </p>

              <p>
                GPS Accuracy: {" "}
                {Math.round(location.accuracy)} meters
              </p>
            </>
          )}

          {error && (
            <p className="gps-error"> {error}</p>
          )}

          <p>
            Home Boundary: {" "}
            {home ? "Configured" : "Not Configured"}
          </p>

          <p>
            Location Status: {" "}
            <strong>
              {status === "inside"
              ? "INSIDE BOUNDARY"
              : status === "outside"
              ? "OUTSIDE BOUNDARY"
              : status === "uncertain"
              ? "LOCATION UNCERTAIN"
              : "Waiting for Setup"}
            </strong>
          </p>

          <button 
            onClick={setHomeLocation}
            disabled={!location}>
            Set Current Location as Home
          </button>
          
          <button 
            onClick={clearHomeocation}
            disabled={!home}>
            Clear Home Boundary
          </button>

          <p>
            Boundary Radius: {GEOFENCE_RADIUS} meters
          </p>

        
        </section>

      <main>
        <section className="map-section">
          {/* Search bar for selecting destination. */}
          <SearchBar onSelectDestination={handleDestinationSelect} />
          // automatic map swithcing
          {
            isInside ? (
              <>
                <h2> Custom Map Campus</h2>
                  {/*display the map*/}
                  <SchoolMap 
                    nodes={mapNodes} 
                    edges={mapEdges} 
                    startNode={startNode} 
                    destination={destination} 
                    route={route} 
                    coordinates={coordinates}
                    onMapClick={handleMapClick}
                  />
              </>
            ) : (
              <>
                <h2>Outdoor GPS Map</h2>

                <OutdoorMap
                  location={activeLocation}
                  home = {home}
                  radius={GEOFENCE_RADIUS}
                />

                {
                  status === "uncertain" && (
                    <p>
                      GPS is near the boundary.
                      Waiting for more reliable position
                    </p>
                  )
                }
                {status === "not-configured" && (
                <p>
                  Set your home location to activate the geofence.
                </p>
              )}
              </>
            )
          }
        </section>

        <aside className="navigation-panel">
          <p>Active Latitude: {location?.lat?.toFixed(6) ?? "Waiting"}</p>
          <p>Active Longitude: {location?.lng?.toFixed(6) ?? "Waiting"}</p>
          <p>Geofence Result: {status}</p>
          <p>Displayed Map: {isInside ? "School Map" : "Outdoor Map"}</p>
          <h2>Navigation</h2>
          <p>Starting point: Main Entrance</p>
          <p>Destination: {destination ? destination.name : "No destination selected"}</p>

          {route && (
            <div>
              <h3>Route Instructions:</h3>
              {route.map((node, index) => (
                <p key={node.id}>
                  {index + 1}. {node.name} ({node.type})
                </p>
              ))}
            </div>
          )}

          <button
            onClick={startNavigation}
            disabled={!route}
          >
            Start Navigation
          </button>

          <button
            onClick={stopNavigation}
          >
            Stop Navigation
          </button>

          <hr />

          <h3> Map Coordinates</h3>

          <p>X: {coordinates.x}</p>
          <p>Y: {coordinates.y}</p>

          <small>Click on the map to get coordinates.</small>
        </aside>
      </main>
    </div>
  )
}

export default App
