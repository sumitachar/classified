import React, { useState } from 'react'
import SearchComponent from './SearchComponent'

const NewLaunchSearchBar = ({ activeTab }) => {
    const [searchInput, setSearchInput] = useState("");
    return (
        <div className="d-md-block d-none">

            <div className="search-box">
                <button className="custom-select">Residential</button>
                <SearchComponent searchInput={searchInput} setSearchInput={setSearchInput} />
                <button className="search-btn">Search</button>
            </div>
        </div>
    )
}

export default NewLaunchSearchBar
