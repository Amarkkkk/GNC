import { useMapEvents } from "react-leaflet";
import { MAP_HEIGHT } from "../../config/mapConfig";

function CoordinatePicker({onCoordinateSelect}){
    useMapEvents({
        click(e) {
            //leaflet coordinates
            const leafletX = e.latlng.lng;
            const leafletY = e.latlng.lat;

            //convert to image coordinates
            const x = Math.round(leafletX);
            const y = Math.round(MAP_HEIGHT - leafletY);

            //send coordinates to parent
            onCoordinateSelect({
                x, y
            });

            console.log("Selected Map coordinates",{
                x, y
            });

        }
    });
    return null;
}

export default CoordinatePicker;