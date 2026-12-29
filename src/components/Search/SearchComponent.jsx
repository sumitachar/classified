import { useState, useRef, useEffect } from "react";
import axios from "axios";
import "../../pages/Home/home.css";

const SearchComponent = ({
  activeTab,
  onInputChange,
  searchInput,
  setSearchInput,
}) => {
  const [showDropdown, setShowDropdown] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [spokenText, setSpokenText] = useState("");
  const recognitionRef = useRef(null);

  const cities = [
    "Mumbai",
    "Delhi",
    "Kolkata",
    "Bangalore",
    "Pune",
    "Chennai",
    "Hyderabad",
    "Ahmedabad",
    "Surat",
    "Jaipur",
  ];

  useEffect(() => {
    setSearchInput("");
    setShowDropdown(false);
  }, [activeTab, setSearchInput]);

  useEffect(() => {
    return () => {
      // Cleanup voice recognition on unmount
      recognitionRef.current?.stop();
    };
  }, []);

  const handleCityChange = (city) => {
    setSelectedCity(city);
    setShowDropdown(false);
  };

  const handleInputChange = (e) => {
    const value = e.target.value;
    setSearchInput(value);
    setShowDropdown(value.trim().length > 0);
    if (onInputChange) onInputChange(value);
  };

  const handleCityClick = (city) => {
    setSearchInput(city);
    setShowDropdown(false);
  };

  const handleVoiceSearch = () => {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      alert("Speech Recognition not supported.");
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = "en-US";
    recognition.interimResults = true;
    recognitionRef.current = recognition;

    setSpokenText("");
    setIsListening(true);
    recognition.start();

    recognition.onresult = (event) => {
      const transcript = Array.from(event.results)
        .map((result) => result[0].transcript)
        .join("");

      setSpokenText(transcript);

      if (event.results[0].isFinal) {
        setSearchInput(transcript);
        setShowDropdown(true);
        setIsListening(false);
      }
    };

    recognition.onerror = (event) => {
      console.error("Speech recognition error:", event.error);
      alert("Error recognizing speech");
      setIsListening(false);
    };

    recognition.onend = () => {
      setIsListening(false);
    };
  };

  const handleCancelListening = () => {
    recognitionRef.current?.stop();
    setIsListening(false);
  };

  return (
    <>
      <div className="search-input">
        <select
          id="citySelect"
          className="city-select"
          value={searchInput}
          onChange={(e) => handleCityClick(e.target.value)}
        >
          <option value="">Select City</option>
          {cities.map((city, index) => (
            <option key={index} value={city}>
              {city}
            </option>
          ))}
        </select>
        <input
          type="text"
          placeholder='Search 3 BHK for sale in Mumbai'
          className="searchInputText"
          value={searchInput}
          onChange={handleInputChange}
        />
      </div>

      {/* {showDropdown && (
        <div className="city-dropdown">
          {cities
            .filter((city) =>
              city.toLowerCase().includes(searchInput.toLowerCase())
            )
            .map((city, index) => (
              <div
                key={index}
                onClick={() => handleCityClick(city)}
                className="dropdown-item"
              >
                {city}
              </div>
            ))}
        </div>
      )} */}

      <div className="icon-group">
        <i className="fa fa-microphone" onClick={handleVoiceSearch}></i>
      </div>

      {isListening && (
        <div className="voice-modal">
          <div className="modal-content round">
            <div className="mic-container">
              <div className="pulse-ring"></div>
              <i className="fa fa-microphone mic-icon"></i>
            </div>
            <h3>Listening...</h3>
            <p>{spokenText || "Say something..."}</p>
            <button className="cancel-btn" onClick={handleCancelListening}>
              Cancel
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default SearchComponent;
