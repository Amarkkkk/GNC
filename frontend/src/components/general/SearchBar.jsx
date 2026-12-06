import {mapNodes} from "../../data/mapData";

export default function SearchBar({onSelectDestination}) {
    return (
        <div className="search-container">

            <input 
                type="text"
                placeholder="Search for a room or office..."
                id="destinationSearch"
                onChange={(event) => {
                    const keyword = event.target.value.toLowerCase();
                    // search matching places
                    const results = mapNodes.filter(node => 
                        node.name.toLowerCase().includes(keyword));
                    
                    // display search results
                    const container = document.getElementById(
                        "searchResults"
                    );

                    container.innerHTML = "";

                    results.forEach(node => {
                        const button = document.createElement("button");

                        button.textContent = node.name;

                        button.onclick = () => {
                            onSelectDestination(node);
                            container.innerHTML = "";
                        };
                        container.appendChild(button);
                    });
                }}
            />
            <div id="searchResults" className="search-results"/>
        </div>
    )
}