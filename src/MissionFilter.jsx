import "./MissionFilter.css"

function MissionFilter({filter, setFilter}) {
    return(
        <div className="MissionFilter">
            <button onClick={() => setFilter("All")}>
                ALL
            </button>
            <button onClick={() => setFilter("Planned")}>
                PLANNED
            </button>
            <button onClick={() => setFilter("Active")}>
                ACTIVE
            </button>
            <button onClick={() => setFilter("Completed")}>
                COMPLETED
            </button>
        </div>
    )
}

export default MissionFilter;