import { BadgeTurkishLira, CodeSquare, Heater } from "lucide-react";
import { getAxiosInstance } from "./Axiosinstance";
import { endpoints } from "./Endpoint";
import { MdEggAlt } from "react-icons/md";
import { FaHandHoldingHeart } from "react-icons/fa";
export const ApiService = {
  fetchOrgDetails: async (orgId) => {
    try{
          const response = await getAxiosInstance().get(endpoints.organizationDetails(orgId));
      return response.data;
    }
    catch(err){
      console.log("An error occured in fetchOrgDetails",err);
    }
  },
  fetchSliderImages: async (orgId) => {
    try {
      const response = await getAxiosInstance().get(endpoints.sliderImages(orgId));
      return response.data;
    } catch (err) {
      console.error("Error fetching slider images:", err);
      return { imagesList: [] }; // fallback
    }
  },
fetchComplainTypes:async(orgId)=>{
  try{
    const response =await getAxiosInstance().get(endpoints.fetchComplainTypes(orgId));
    return response.data;
  }
  catch(err){
    console.log("Error while fetching Complain",err);
  return [];
  }
},

complainEntry:async (data)=>{
  try{
    const response=await getAxiosInstance().post(endpoints.complainEntry(),data);
    return response.data;
  }
  catch(err){
    console.log("An error occured in complain",err);  
  return{response:[]}
  }
},

tariffChecker: async (orgId, customerTypeId, tapSizeId, fromUnit, toUnit) => {
    try {
      const url = endpoints.tariffChecker(orgId, customerTypeId, tapSizeId, fromUnit, toUnit);
      console.log("ApiService.tariffChecker request URL:", url);

      const res = await getAxiosInstance().get(url);
      const data = res?.data;

      if (Array.isArray(data)) return data;
      if (Array.isArray(data?.response)) return data.response;
      if (Array.isArray(data?.data)) return data.data;

      return data ?? [];
    } catch (err) {
      console.error("error occured in tariffChecker", err?.response?.status, err?.response?.data || err.message);
      return []; 
    }
  },


allTariffDetails:async(orgId)=>{
  try{
    const response= await getAxiosInstance().get(endpoints.allTariffDetails(orgId))
return response.data;
  }
  catch(err){
    console.log("An error occured in tariffDetails",err);
        return { response: [] };
  }
},
organizationBasicDetail:async(orgId)=>{
  try{
    const response= await getAxiosInstance().get(endpoints.organizationBasicDetail(orgId));
    return response.data;
  }
  catch(err){
    console.log("An error occured in organizationBasicDetails",err);
    return {response:[]};
  }
},
fetchReadingScheduleList:async(orgId)=>{
  try{
const response= await getAxiosInstance().get(endpoints.fetchReadingScheduleList(orgId));
return response.data;
  }
  catch(err){
    console.log("An error occured in ReadingScheduleList",err);
    return {response:[]};
  }
},
fetchScheduleList:async(orgId)=>{
  try{
    const response =await getAxiosInstance().get(endpoints.fetchScheduleList(orgId));
    return response.data;
  }
  catch(err){
    console.log("An error occured in fetchScheduleList",err);
    return {response:[]}
  }
},
fetchStaffs:async(orgId)=>{
  try{
    const response= await getAxiosInstance().get(endpoints.fetchStaffs(orgId));
    return response.data;
  }
  catch(err){
    console.log("An error occured in fetchStaff",err);
    return {response:[]};
  }
},
fetchGalleries:async(orgId)=>{
  try{
    const response= await getAxiosInstance().get(endpoints.fetchGalleries(orgId));
    return response.data;
  }
  catch(err){
    console.log("An error occured in fetchGalleries",err);
    return {response:[]}
  }
},
fetchOutStanding:async(orgId,customerNo)=>{
  try{
    const response= await getAxiosInstance().get(endpoints.fetchOutStanding(orgId,customerNo));
    return response.data;
  }
  catch(err){
    console.log("An erorr occured in fetchOustanding",err);
    return{response:[]};
  }
},
fetchAccountProfile:async(orgId)=>{
  try{
    const response= await getAxiosInstance().get(endpoints.fetchAccountProfile(orgId));
    return response;
  }
  catch(err){
    console.log("An error occured in fetchAccountProfile",err);
    return {response:[]};
  }
},
fetchCustomerCountProfile:async(orgId)=>{
  try{
    const response=await getAxiosInstance().get(endpoints.fetchCustomerCountProfile(orgId));
    return response;
  }
  catch(err){
    console.log("error occured in fetchCustomerCountProfile",err);
    return{response:[]}
  }
},
fetchNewsUpdates:async(orgId)=>{
  try{
    const response=await getAxiosInstance().get(endpoints.fetchNewsUpdates(orgId));
    return response.data;
  }
  catch(err){
    console.log("An error occured in fetchNewsUpdates",err);
    return {response:[]};
  }
},
fetchNoticeUpdates:async(orgId)=>{
  try{
    const response= await getAxiosInstance().get(endpoints.fetchNoticeUpdates(orgId));
    return response.data;
  }
  catch(err){
    console.log("An error Occured",err);
    return {response:[]};
  }
},
fetchAboutUs:async(orgId)=>{
  try{
    const response=await getAxiosInstance().get(endpoints.fetchAboutUs(orgId));
    return response.data;
  }
  catch(err){
    console.log("An error occured in AboutUs",err);
    return{response:[]}
  }
},
  fetchDownloads: async (orgId) => {
    try {
      const response = await getAxiosInstance().get(endpoints.fetchDownloads(orgId));
      return response.data; // already returns the data
    } catch (err) {
      console.error("Error fetching downloads:", err);
      return { messageWithImg: [] }; // default empty
    }
  },
  contactEntry:async (data)=>{
  try{
    const response=await getAxiosInstance().post(endpoints.contactEntry(),data);
    return response.data;
  }
  catch(err){
    console.log("An error occured in contactEntry",err);  }
},
AnnualReport:async(orgId)=>{
  try{
    const response= await getAxiosInstance().get(endpoints.AnnualReport(orgId));
    return response.data;
  }
  catch(err){
    console.log("An error Occured in AnnualReport",err);
    return {response:[]};
  }
},
AuditReport:async(orgId)=>{
  try{
    const response= await getAxiosInstance().get(endpoints.AuditReport(orgId));
    return response.data;
  }
  catch(err){
    console.log("An error Occured in AuditReport",err);
return {response:[]}  }
},
 fetchPaymentGatewatDetails:async(orgId)=>{
  try{
    const response=await getAxiosInstance().get(endpoints. fetchPaymentGatewatDetails(orgId));
  return response.data;
  }
  catch(err){
    console.log("An error occured in PaymentGateway",err);
    return{response:[]};
  }
 },
   fetchPopup:async(orgId)=>{
    try{
      const response=await getAxiosInstance().get(endpoints.fetchPopup(orgId));
      return response.data;
    }
    catch(err){
      console.log("An error occured in fetchPopup",err);
      return{response:[]}
    }
   },
 fetchChairPersonMessage:async(orgId)=>{
  try{
    const response= await getAxiosInstance().get(endpoints.fetchChairPersonMessage(orgId));
    return response.data;
  }
  catch(err){
    console.log("An error occured in  fetchChairPersonMessage",err);
    return{response:[]}
  }
 },
fetchheadmessage: async (orgId) => {
   try {
     const response = await getAxiosInstance().get(endpoints.fetchheadmessage(orgId));
     return response.data;
   } catch (err) {
     console.log("An error occured in headmessage", err);
     return { response: [] };
   }
 },
fetchOrganizationhistory:async(orgId)=>{
  try{
    const response= await getAxiosInstance().get(endpoints.fetchOrganizationhistory(orgId));
    return response.data;
  }
  catch(err){
    console.log("An error occured in fetchOrganization history",err);
    return {response:[]}
  }
},
fetchCommitteeData:async(orgId)=>{
  try{
    const response= await getAxiosInstance().get(endpoints.fetchCommitteeData(orgId));
    return response.data;
  }
  catch(err){
    console.log("An error occured in fetchCommitteeData",err);
    return{response:[]};
  }
},
//

};