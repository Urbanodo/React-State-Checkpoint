import React, { Component } from "react";
import "./App.css";

class App extends Component {
  constructor(props) {
    super(props);
    this.state = {
      person: {
        fullName: "Yaovi Urbain Dohoungbo",
        bio: "Développeur passionné par React et les technologies web.",
        imgSrc:
          "https://scontent.fdkr9-1.fna.fbcdn.net/v/t39.30808-6/612333161_25714518654854699_4625701170757194472_n.jpg?stp=dst-jpg_p526x296_tt6&_nc_cat=106&ccb=1-7&_nc_sid=127cfc&_nc_eui2=AeEWkgKD1eCw9EzqC3ky5E1HqRlgbNoN71epGWBs2g3vV1I8oQBll1wx8mvJe4-b1LTTwhKl4q_NYjEqNV1MKiV6&_nc_ohc=hrhJXLwpaiwQ7kNvwFoDv96&_nc_oc=Adky_VODL7T5jJv1vmDjeYzq6RydZcsBfNGDOz9cg8qNcOMn0RLmaZSF6nW9dVCoemgg4Hzoqc5zMsm0tv932flw&_nc_zt=23&_nc_ht=scontent.fdkr9-1.fna&_nc_gid=GckJX5DSJ06PVQQch3dXhw&oh=00_AfpWLjfwNzmUqhMuAtfT3gXR42VmLYzdZc-ZZ2yuv3QzrQ&oe=6975306B",
        profession: "Développeur Full-stack",
      },
      shows: false,
      elapsedTime: 0,
    };
  }

  toggleProfile = () => {
    this.setState({ shows: !this.state.shows });
  };

  componentDidMount() {
    this.interval = setInterval(() => {
      this.setState((prev) => ({
        elapsedTime: prev.elapsedTime + 1,
      }));
    }, 1000);
  }

  componentWillUnmount() {
    clearInterval(this.interval);
  }

  render() {
    const { person, shows, elapsedTime } = this.state;

    return (
      <div className="App">
        <button className="toggle-btn" onClick={this.toggleProfile}>
          {shows ? "Masquer le profil" : "Afficher le profil"}
        </button>

        <div className={shows ? "profile show" : "profile hide"}>
          {shows && (
            <>
              <img
                src={person.imgSrc}
                alt={person.fullName}
                className="profile-img"
              />
              <h2>{person.fullName}</h2>
              <p><strong>Bio:</strong> {person.bio}</p>
              <p><strong>Profession:</strong> {person.profession}</p>
            </>
          )}
        </div>

        <div className="timer">
          ⏱ Temps écoulé depuis le montage : {elapsedTime}s
        </div>
      </div>
    );
  }
}

export default App;
