import { useState } from 'react';
import MissionFilter from "./MissionFilter";
import MissionCard from "./MissionCard";
import MissionAction from "./MissionAction";
import "./MissionControl.css";

function MissionControl({initialMissions}) {
    
    const [missions, setMissions] = useState(initialMissions);

    const [filter, setFilter] = useState("All");

    const filteredMissions = 
        filter === "All"
        ? missions
        : missions.filter(mission => mission.status === filter);
    
    const updatedStatus = (id, newStatus) => {
        setMissions(missions.map(mission => {
            if(mission.id === id) {
                return {...mission, status: newStatus}
            }
            else {
                return mission
            }
        }))
    }

    return (
        <div className ="MissionControl">
            <h2>Space Mission Control</h2>

            {/* Render MissionFilter and pass the current filter and setter function as props */}
            <MissionFilter filter={filter} setFilter={setFilter}/>
            <ul>
                {filteredMissions.map(m => (
                    <li key={m.id} className="mission-row">
                        <MissionCard
                        name={m.name}
                        status={m.status}
                        crew={m.crew} />
                        <MissionAction
                        id={m.id}
                        status={m.status}
                        updatedStatus ={updatedStatus} />
                    </li>
                ))}
            </ul>
        </div>
    )

    // - MissionCard (to display mission details)
    // - MissionAction (to update mission status)

    // It will also handle updating mission status and filtering missions
}

export default MissionControl;