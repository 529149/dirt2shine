import { useKeycloak } from "@react-keycloak/web";

const Profile = () => {
  const { keycloak } = useKeycloak();
  //console.log(keycloak);

  return (
    <div style={{ padding: 20 }}>
      <h1>User Profile</h1>
      <p>
        <strong>Username:</strong> {keycloak.tokenParsed?.preferred_username}
      </p>
      <p>
        <strong>Email:</strong> {keycloak.tokenParsed?.email}
      </p>
    </div>
  );
};

export default Profile;
