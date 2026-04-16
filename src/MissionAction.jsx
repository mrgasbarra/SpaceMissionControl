import "./MissionAction.css";

function MissionAction({id, status, updatedStatus}) {
    return(
        <div className="MissionAction">
            <button onClick={() => updatedStatus(id, "Active")}>
                LAUNCH
            </button>
            <button onClick={() => updatedStatus(id, "Completed")}>
                COMPLETED
            </button>
        </div>
    )
}

export default MissionAction;