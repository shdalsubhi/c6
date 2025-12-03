import { useSelector } from "react-redux";
import userimg from "../Images/user.png";
import Location from './Location'
import { useEffect, useState } from "react";
import axios from "axios";

const User = () => {
 const {user,isLogin} = useSelector(state => state.users)
 const [ip,setIp] = useState(null)
 const [country,setCountry] = useState(null)
 const [region,setRegion] = useState(null)
 async function getGeoLocationData(params) {
  try{
    const response = await axios.get(`https://geo.ipify.org/api/v2/country?apiKey=at_o99LxWcnHMgEq3CTUAkmHfGf8aSpq`)
    setIp(response.data.ip)
    setCountry(response.data.country)
    setRegion(response.data.region)
  }
  catch(error){
    console.log()
  }
 }
 useEffect(()=>{
  getGeoLocationData()
 },[])
  return (
    <div>
      <img src={userimg} className="userImage" alt=""/>
      <p>
        <h6>{user?.name}</h6>  
        <h6>{user?.email}</h6>  
        <h6>{user?._id}</h6>
        <h5>{ip}</h5>
        <h5>{country}</h5>
        <h5>{region}</h5>
      </p>
    </div>
  );
};

export default User;
