import { View, Map } from "ol";
import TileLayer from "ol/layer/Tile";
import OSM from "ol/source/OSM";
import { fromLonLat } from "ol/proj";

const form = document.querySelector("form")! as HTMLFormElement;

const addressInput = document.getElementById("address")! as HTMLInputElement;

const info = document.querySelector("ul")! as HTMLUListElement;


type Data = {
    addresstype : string;
    class       : string;
    display_name: string;
    importance  : number;
    lat         : string;
    lon         : string;
    name        : string;
    place_id    : number;
    place_rank  : number;
    type        : string;
}

async function searchAddressHandler(event: Event) {
    event.preventDefault();
    
    const address = addressInput.value;
    if (!address) return alert("Please enter an address");
    
    const res = await fetch(`https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(address)}`);
    const data: Data[] = await res.json();

    if (!data.length) {
        alert("Address not found!");
        info.innerHTML = "";
        document.getElementById('map')!.innerHTML = '';
        return;
    }
    const firstData = data[0]

    info.innerHTML = "";
    
    const li = document.createElement("li") as HTMLElement;
    li.textContent = firstData.display_name;
    info.appendChild(li);

    const li2 = document.createElement("li") as HTMLElement;
    li2.textContent = firstData.addresstype;
    info.appendChild(li2);

    const li3 = document.createElement("li") as HTMLElement;
    li3.textContent = firstData.class;
    info.appendChild(li3);

    const li4 = document.createElement("li") as HTMLElement;
    li4.textContent = firstData.importance.toString();
    info.appendChild(li4);

    const li5 = document.createElement("li") as HTMLElement;
    li5.textContent = firstData.lat;
    info.appendChild(li5);

  console.log(data)
 
  const coordinates = {lat: parseFloat(firstData.lat), lng: parseFloat(firstData.lon)}; // Can't fetch coordinates from Google API, use dummy ones
 
  document.getElementById('map')!.innerHTML = ''; // clear <p> from <div id="map">
  new Map({
    target: 'map',
    layers: [
      new TileLayer({
        source: new OSM()
      })
    ],
    view: new View({
      center: fromLonLat([coordinates.lng, coordinates.lat]),
      zoom: 16
    })
  });
}

form.addEventListener("submit", searchAddressHandler)