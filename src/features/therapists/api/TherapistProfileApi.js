import { useEffect, useState } from "react";
import { getMyProfile } from "../api/TherapistApi";

function TherapistProfile() {
  const [profile, setProfile] = useState(null);

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const res = await getMyProfile();
      setProfile(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  if (!profile) return <p>Loading...</p>;

  return (
    <div>
      <h2>Therapist Profile</h2>

      <p>{profile.prof_details}</p>

      <p>Session Charge: {profile.session_charge}</p>

      <p>Duration: {profile.session_duration} mins</p>

      <p>Rating: {profile.average_rating}</p>

      <h3>Languages</h3>

      {profile.languages.map((lang) => (
        <p key={lang.id}>{lang.name}</p>
      ))}

      <h3>Specialities</h3>

      {profile.specialities.map((spec) => (
        <p key={spec.id}>{spec.name}</p>
      ))}
    </div>
  );
}

export default TherapistProfile;