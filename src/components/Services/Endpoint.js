export const endpoints = {
organizationDetails: (orgId) => `WaterTariffSystem-web/webresources/v2/sms/fetchOrganizationDetailsWeb/${orgId}`,
sliderImages: (orgId) => `WaterTariffSystem-web/webresources/customer/sliderImages/${orgId}`,
fetchComplainTypes:(orgId)=>`WaterTariffSystem-web/webresources/customer/complainTypesForWebsite/${orgId}`,
  
complainEntry:()=> `/WaterTariffSystem-web/webresources/customer/saveComplainEntry`,
tariffChecker: (orgId, customerTypeId, tapSizeId, fromUnit, toUnit) =>
    `WaterTariffSystem-web/webresources/customer/tariffChecker/${orgId}/${customerTypeId}/${tapSizeId}/${fromUnit}/${toUnit}`,
allTariffDetails:(orgId)=>`WaterTariffSystem-web/webresources/customer/allTariffDetails/${orgId}`,
organizationBasicDetail :(orgId)=>`WaterTariffSystem-web/webresources/customer/organizationBasicDetail/${orgId}`,

fetchReadingScheduleList:(orgId)=>`WaterTariffSystem-web/webresources/customer/meterReadingSchedule/${orgId}`,
 fetchScheduleList:(orgId)=>`WaterTariffSystem-web/webresources/nrw/wdMasterList/${orgId}`,
fetchStaffs:(orgId)=> `WaterTariffSystem-web/webresources/customer/staffCommittee/${orgId}`,
fetchGalleries:(orgId)=>`WaterTariffSystem-web/webresources/customer/organizationGallery/web/${orgId}`,

fetchOutStanding:(orgId,customerNo)=>`WaterTariffSystem-web/webresources/customer/outstandingForWebSite/${orgId}/${customerNo}`,
fetchAccountProfile:(orgId)=>`WaterTariffSystem-web/webresources/admin/accountNatureBalance/${orgId}`,
fetchCustomerCountProfile:(orgId)=>`WaterTariffSystem-web/webresources/admin/customerCount/${orgId}`,
fetchNewsUpdates:(orgId)=>`WaterTariffSystem-web/webresources/customer/newsAndNotice/web/${orgId}/news`,

fetchNoticeUpdates: (orgId) => `WaterTariffSystem-web/webresources/customer/newsAndNotice/web/${orgId}/notice`,
fetchAboutUs:(orgId)=>`WaterTariffSystem-web/webresources/customer/aboutUs/web/${orgId}`,
fetchDownloads:(orgId)=>`WaterTariffSystem-web/webresources/customer/organizationDocument/web/${orgId}`,
contactEntry:()=>  `/WaterTariffSystem-web/webresources/customer/contactEntry`,

AnnualReport:(orgId)=>`/WaterTariffSystem-web/webresources/customer/webComponent/${orgId}/annual-reports`,
AuditReport:(orgId)=>`/WaterTariffSystem-web/webresources/customer/webComponent/${orgId}/audit-reports`,   
fetchPaymentGatewatDetails:(orgId)=>`WaterTariffSystem-web/webresources/admin/paymentGateWayURL/${orgId}`,
fetchPopup:(orgId)=>`WaterTariffSystem-web/webresources/customer/popup/web/${orgId}`,

fetchChairPersonMessage:(orgId)=>`WaterTariffSystem-web/webresources/customer/webComponent/${orgId}/functional-component`,
 fetchheadmessage:(orgId)=>`https://watersoft.com.np/WaterTariffSystem-web/webresources/customer/messagesFromStaffs/web/${orgId}`,
 fetchOrganizationhistory:(orgId)=>`https://watersoft.com.np/WaterTariffSystem-web/webresources/customer/webComponent/${orgId}/organization-history`,
 fetchCommitteeData:(orgId)=>`https://watersoft.com.np/WaterTariffSystem-web/webresources/customer/staffCommittee2/${orgId}`,
// fetchConsumerNotice:(orgId)=>`https://watersoft.com.np/WaterTariffSystem-web/webresources/customer/webComponent/${orgId}/consumer-notice
// `,
          

};

    