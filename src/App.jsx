import React, { Component } from "react";

class App extends Component {
  constructor(props) {
    super(props);
    this.state = {
      person: {
        fullName: "John Doe",
        bio: "A passionate software developer with a love for clean code and design.",
        imgSrc: "https://via.placeholder.com/150",
        profession: "Full Stack Developer",
      },
      shows: false,
      mountedTime: 0,
    };
    this.intervalId = null;
  }

  componentDidMount() {
    this.intervalId = setInterval(() => {
      this.setState((prevState) => ({
        mountedTime: prevState.mountedTime + 1,
      }));
    }, 1000);
  }

  componentWillUnmount() {
    clearInterval(this.intervalId);
  }

  toggleProfile = () => {
    this.setState((prevState) => ({
      shows: !prevState.shows,
    }));
  };

  render() {
    const { person, shows, mountedTime } = this.state;

    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100 p-4">
        <h1 className="text-3xl font-bold mb-6 text-blue-600">
          React Class Component Profile
        </h1>

        <button
          onClick={this.toggleProfile}
          className="bg-blue-500 text-white px-6 py-2 rounded hover:bg-blue-600 transition"
        >
          {shows ? "Hide Profile" : "Show Profile"}
        </button>

        {shows && (
          <div className="mt-8 bg-white shadow-lg p-6 rounded-lg text-center w-full max-w-md">
            <img
              src={person.imgSrc}
              alt="Profile"
              className="w-32 h-32 rounded-full mx-auto mb-4 object-cover"
            />
            <h2 className="text-xl font-semibold text-gray-800">
              {person.fullName}
            </h2>
            <p className="text-gray-600 italic">{person.profession}</p>
            <p className="mt-3 text-gray-700">{person.bio}</p>
          </div>
        )}

        <p className="mt-6 text-gray-500 text-sm">
          Component mounted since:{" "}
          <span className="font-medium">{mountedTime}</span> second(s)
        </p>
      </div>
    );
  }
}

export default App;
