//Note- This script may delete the latest four months of records, before adding new action-history
let toBeDeleted = false;
//Insertion of action-history Records
let toBeInserted = false;
//Action Taken by many users
let multiUser = false;
let fillDelinquencyGraph = false;

//Prerequisites
let applicantType = "primary"//primary or Applicantype
let agent = "demouser1";
let agentHierarchy = "India Head Office";

//For each account, specify action taken by user which is useful for analytics
let accountsDetail = {
    accountNumbers: ["9001235", "9222221"],
    accountInfo: {
        GCAR00069: ['ire00001', 'f6acbc99-172b-40f0-8e51-1b55db57395d', 80.2592, 13.0068, '12, 1st Main Road, Gandhi Nagar, Adyar, Chennai, Tamil Nadu 600020, India'],
        GCAR00070: ['ire00026', 'f6acbc99-172b-40f0-8e51-1b55db57395d', 80.2587, 13.0059, '25, 2nd Main Road, Gandhi Nagar, Adyar, Chennai, Tamil Nadu 600020, India'],
        GCAR00072: ['ire00024', 'f6acbc99-172b-40f0-8e51-1b55db57395d', 80.2592, 13.0068, '12, 1st Main Road, Gandhi Nagar, Adyar, Chennai, Tamil Nadu 600020, India'],
        GCAR00074: ['ire00024', 'f6acbc99-172b-40f0-8e51-1b55db57395d', 80.2587, 13.0059, '25, 2nd Main Road, Gandhi Nagar, Adyar, Chennai, Tamil Nadu 600020, India'],
        GCAR00281: ['senapati', 'f6acbc99-172b-40f0-8e51-1b55db57395d', 80.2592, 13.0068, '12, 1st Main Road, Gandhi Nagar, Adyar, Chennai, Tamil Nadu 600020, India'],
        GCAR00280: ['senapati', 'f6acbc99-172b-40f0-8e51-1b55db57395d', 80.2587, 13.0059, '25, 2nd Main Road, Gandhi Nagar, Adyar, Chennai, Tamil Nadu 600020, India'],
        GCAR00279: ['senapati', 'f6acbc99-172b-40f0-8e51-1b55db57395d', 80.2599, 13.0048, '8, 3rd Main Road, Gandhi Nagar, Adyar, Chennai, Tamil Nadu 600020, India'],
        GCAR00278: ['senapati', 'f6acbc99-172b-40f0-8e51-1b55db57395d', 80.2604, 13.0037, '41, 4th Main Road, Gandhi Nagar, Adyar, Chennai, Tamil Nadu 600020, India'],
        GCAR00277: ['senapati', 'f6acbc99-172b-40f0-8e51-1b55db57395d', 80.2583, 13.0071, '19, 5th Street, Gandhi Nagar, Adyar, Chennai, Tamil Nadu 600020, India'],
        GCAR00276: ['senapati', 'f6acbc99-172b-40f0-8e51-1b55db57395d', 80.2595, 13.0062, '33, 6th Street, Gandhi Nagar, Adyar, Chennai, Tamil Nadu 600020, India'],
        GCAR00275: ['senapati', 'f6acbc99-172b-40f0-8e51-1b55db57395d', 80.2602, 13.0031, '14, 1st Avenue, Indira Nagar, Adyar, Chennai, Tamil Nadu 600020, India'],
        GCAR00274: ['senapati', 'f6acbc99-172b-40f0-8e51-1b55db57395d', 80.2596, 13.0025, '28, 2nd Avenue, Indira Nagar, Adyar, Chennai, Tamil Nadu 600020, India'],
        GCAR00273: ['senapati', 'f6acbc99-172b-40f0-8e51-1b55db57395d', 80.2589, 13.0042, '39, 3rd Avenue, Indira Nagar, Adyar, Chennai, Tamil Nadu 600020, India'],
        GCAR00272: ['senapati', 'f6acbc99-172b-40f0-8e51-1b55db57395d', 80.2591, 13.0053, '52, 4th Avenue, Indira Nagar, Adyar, Chennai, Tamil Nadu 600020, India'],
        GCAR00271: ['senapati', 'f6acbc99-172b-40f0-8e51-1b55db57395d', 80.2586, 13.0064, '67, 5th Avenue, Indira Nagar, Adyar, Chennai, Tamil Nadu 600020, India'],
        GCAR00270: ['senapati', 'f6acbc99-172b-40f0-8e51-1b55db57395d', 80.2581, 13.0076, '80, 6th Avenue, Indira Nagar, Adyar, Chennai, Tamil Nadu 600020, India'],
        GCAR00269: ['senapati', 'f6acbc99-172b-40f0-8e51-1b55db57395d', 80.2554, 13.0009, '9, 1st Cross Street, Kasturba Nagar, Adyar, Chennai, Tamil Nadu 600020, India'],
        GCAR00268: ['senapati', 'f6acbc99-172b-40f0-8e51-1b55db57395d', 80.2561, 13.0017, '22, 2nd Cross Street, Kasturba Nagar, Adyar, Chennai, Tamil Nadu 600020, India'],
        GCAR00267: ['senapati', 'f6acbc99-172b-40f0-8e51-1b55db57395d', 80.2557, 13.0024, '37, 3rd Cross Street, Kasturba Nagar, Adyar, Chennai, Tamil Nadu 600020, India'],
        GCAR00181: ['senapati', 'f6acbc99-172b-40f0-8e51-1b55db57395d', 80.2552, 13.0032, '48, 4th Cross Street, Kasturba Nagar, Adyar, Chennai, Tamil Nadu 600020, India'],
        GCAR00180: ['senapati', 'f6acbc99-172b-40f0-8e51-1b55db57395d', 80.2566, 13.0003, '59, 5th Cross Street, Kasturba Nagar, Adyar, Chennai, Tamil Nadu 600020, India'],
        GCAR00179: ['senapati', 'f6acbc99-172b-40f0-8e51-1b55db57395d', 80.2569, 13.0011, '73, 6th Cross Street, Kasturba Nagar, Adyar, Chennai, Tamil Nadu 600020, India'],
        GCAR00178: ['senapati', 'f6acbc99-172b-40f0-8e51-1b55db57395d', 80.2548, 12.9995, '11, 1st Street, Shastri Nagar, Adyar, Chennai, Tamil Nadu 600020, India'],
        GCAR00177: ['senapati', 'f6acbc99-172b-40f0-8e51-1b55db57395d', 80.2542, 13.0004, '26, 2nd Street, Shastri Nagar, Adyar, Chennai, Tamil Nadu 600020, India'],
        GCAR00176: ['senapati', 'f6acbc99-172b-40f0-8e51-1b55db57395d', 80.2539, 13.0012, '34, 3rd Street, Shastri Nagar, Adyar, Chennai, Tamil Nadu 600020, India'],
        GCAR00175: ['senapati', 'f6acbc99-172b-40f0-8e51-1b55db57395d', 80.2545, 13.0021, '47, 4th Street, Shastri Nagar, Adyar, Chennai, Tamil Nadu 600020, India'],
        GCAR00174: ['senapati', 'f6acbc99-172b-40f0-8e51-1b55db57395d', 80.2563, 12.9984, '6, 1st Cross Street, Parameshwari Nagar, Adyar, Chennai, Tamil Nadu 600020, India'],
        GCAR00173: ['senapati', 'f6acbc99-172b-40f0-8e51-1b55db57395d', 80.2559, 12.9991, '18, 2nd Cross Street, Parameshwari Nagar, Adyar, Chennai, Tamil Nadu 600020, India'],
        GCAR00172: ['senapati', 'f6acbc99-172b-40f0-8e51-1b55db57395d', 80.2556, 12.9998, '29, 3rd Cross Street, Parameshwari Nagar, Adyar, Chennai, Tamil Nadu 600020, India'],
        GCAR00171: ['senapati', 'f6acbc99-172b-40f0-8e51-1b55db57395d', 80.2551, 13.0006, '42, 4th Cross Street, Parameshwari Nagar, Adyar, Chennai, Tamil Nadu 600020, India'],
        GCAR00170: ['senapati', 'f6acbc99-172b-40f0-8e51-1b55db57395d', 80.261, 13.0027, '15, Besant Avenue, Adyar, Chennai, Tamil Nadu 600020, India'],
        GCAR00169: ['senapati', 'f6acbc99-172b-40f0-8e51-1b55db57395d', 80.258, 13.005, '31, LB Road, Adyar, Chennai, Tamil Nadu 600020, India'],
        GCAR00168: ['senapati', 'f6acbc99-172b-40f0-8e51-1b55db57395d', 80.2469, 13.0084, '54, Canal Bank Road, Adyar, Chennai, Tamil Nadu 600020, India'],
        GCAR00167: ['senapati', 'f6acbc99-172b-40f0-8e51-1b55db57395d', 80.2436, 13.0209, '7, 1st Main Road, Kotturpuram Extension, Adyar, Chennai, Tamil Nadu 600085, India'],
        GCDUB00001: ['ire00001', 'f6acbc99-172b-40f0-8e51-1b55db57395d', 80.2551, 13.0006, '42, 4th Cross Street, Parameshwari Nagar, Adyar, Chennai, Tamil Nadu 600020, India'],
        GCDUB00002: ['ire00001', 'f6acbc99-172b-40f0-8e51-1b55db57395d', 80.261, 13.0027, '15, Besant Avenue, Adyar, Chennai, Tamil Nadu 600020, India'],
        GCDUB00003: ['ire00001', 'f6acbc99-172b-40f0-8e51-1b55db57395d', 80.258, 13.005, '31, LB Road, Adyar, Chennai, Tamil Nadu 600020, India'],
        GCDUB00004: ['ire00001', 'f6acbc99-172b-40f0-8e51-1b55db57395d', 80.2469, 13.0084, '54, Canal Bank Road, Adyar, Chennai, Tamil Nadu 600020, India'],
        GCDUB00005: ['ire00001', 'f6acbc99-172b-40f0-8e51-1b55db57395d', 80.2436, 13.0209, '7, 1st Main Road, Kotturpuram Extension, Adyar, Chennai, Tamil Nadu 600085, India'],
        GLON00350: ['ire00090', 'f6acbc99-172b-40f0-8e51-1b55db57395d', 80.2436, 13.0209, '7, 1st Main Road, Kotturpuram Extension, Adyar, Chennai, Tamil Nadu 600085, India'],
        GLON00351: ['ire00090', 'f6acbc99-172b-40f0-8e51-1b55db57395d', 80.2551, 13.0006, '42, 4th Cross Street, Parameshwari Nagar, Adyar, Chennai, Tamil Nadu 600020, India'],
        GLON00352: ['ire00090', 'f6acbc99-172b-40f0-8e51-1b55db57395d', 80.261, 13.0027, '15, Besant Avenue, Adyar, Chennai, Tamil Nadu 600020, India'],
        GLON00353: ['ire00090', 'f6acbc99-172b-40f0-8e51-1b55db57395d', 80.258, 13.005, '31, LB Road, Adyar, Chennai, Tamil Nadu 600020, India'],
        GLON00354: ['ire00090', 'f6acbc99-172b-40f0-8e51-1b55db57395d', 80.2469, 13.0084, '54, Canal Bank Road, Adyar, Chennai, Tamil Nadu 600020, India'],
        GLON00355: ['ire00090', 'f6acbc99-172b-40f0-8e51-1b55db57395d', 80.2436, 13.0209, '7, 1st Main Road, Kotturpuram Extension, Adyar, Chennai, Tamil Nadu 600085, India']
    },
    actions: {
        ptpKept: ["2026-03-03"],
        ptpPartial: [],
        ptpBroken: [],
        ptp: [],
        callTerminated: [],
        callBackLater: [],
        notes: [],
        meetingRequest: [],
        letter: [],
        allocation: [],
        sms: [],
        email: [],
        onHold: [],
        callNoOutcome: [],
        arr: [],
        arrBroken: [],
        arrKept: [],
        arrPartial: []
    }
};
let delinquencyAccounts = [];


let userName, latitude, longtitude, agentId, address = null;
for (let accountNum of accountsDetail.accountNumbers) {
    if (multiUser && accountNum in accountsDetail.accountInfo) {
        userName = accountsDetail.accountInfo[accountNum][0];
        agentId = accountsDetail.accountInfo[accountNum][1];
        longtitude = accountsDetail.accountInfo[accountNum][2];
        latitude = accountsDetail.accountInfo[accountNum][3];
        address = accountsDetail.accountInfo[accountNum][4];
    } else {
        userName = agent;
    }
    actionHistoryInsert(accountNum, userName, accountsDetail.actions, longtitude, latitude, agentId, address, applicantType, agentHierarchy);


    //console.log(accountNum,userName,longtitude,latitude); 
    // print(accountNum);
}

if(fillDelinquencyGraph){
    for(let accountsNum of delinquencyAccounts){
        delinquncyBucket(accountNum);
        print("Delinquency graph Updated- "+accountNum);
    }
}

function actionHistoryInsert(accountNumber, userName, actionSet, longtitude, latitude, agentId, address, applicantType, agentHierarchy) {
    var actionsoi = actionSet;
    const fourMonthsAgo = new Date();
    const today = new Date();
    let custInfoStatus = db.customerAccountRelationship.countDocuments({
        "am_accountNo": accountNumber,
        "car_relationshipToAccount": applicantType
    });
    let customerId, customerInfo, custName, email, phone = "";
    if (custInfoStatus > 0) {
        customerId = db.customerAccountRelationship.findOne({
            "am_accountNo": accountNumber,
            "car_relationshipToAccount": applicantType
        }).ci_customerId; //primary 
        customerInfo = db.customerInformation.findOne({
            "ci_id": customerId
        });
        const custName = customerInfo.ci_customerNameUnformatted;
        const email = customerInfo.ci_emailAddr[0].value[0];
        const phone = customerInfo.ci_contactThrough[0].value[0];
    }
    var tpMapping = db.accountMasterTPMapping.findOne({
        "am_accountNo": accountNumber
    });
    const DPD = tpMapping.am_avdArrDays;
    const arrear = tpMapping.am_advArrAmt;
    const entity = tpMapping.e_id;
    const client = tpMapping.c_id;
    const pcode = tpMapping.p_code;
    const pname = tpMapping.p_name;
    const campaignVersion = tpMapping.amt_version;
    const campaignCode = tpMapping.tp_code;
    const campaignName = tpMapping.tp_name;
    const allocation = tpMapping.amtp_allocationDetails;
    let doc = db.accountMasterTPMapping.findOne({
        "am_accountNo": accountNumber
    });
    let hierarchyName = null;
    let departmentName = null;
    for (let i = 0; i < allocation.length; i++) {
        if (allocation[i].hierarchy.endsWith(agentHierarchy)) {
            hierarchyName = allocation[i].hierarchy;
            departmentName = allocation[i].departments[0].name;
        }
    }
    const branch = tpMapping.am_associatedBranch;
    let lastActionCCode = null;
    let lastActionContactStatus = null;
    let lastActionTaken = null;
    let lastActionTakenBy = null;
    let lastActionTakenOn = tpMapping.amtp_lastActionTakenOn;
    let ptpAmount = null;
    let ptpArrStatus = null;
    let ptpFollowupDate = "2025-06-18";
    let ptpStatus = null;
    let ptpTakenDate = "2025-06-12";
    let payOn = "2025-06-12";
    fourMonthsAgo.setUTCMonth(fourMonthsAgo.getUTCMonth() - 4);
    fourMonthsAgo.setUTCHours(0, 0, 0, 0);
    today.setUTCHours(23, 59, 59, 999);
    var actionTakenOn = today;
    var amtp_time = today;
    var amtp_meeting = today;
    var amtp_takenBy = userName;
    let actionTime = 0;
    let isRPC = null;
    let actionhistoryID;
    let actionBlock = {};
    let actionLogs = {
        "e_id": entity,
        "accessedAt": today,
        "accessedUrl": "/api/actionImplementation/saveAction",
        "agentId": agentId,
        "agentName": userName,
        "actionTaken": null,
        "am_accountNo": accountNumber,
        "location": {
            "type": "Point",
            "coordinates": [longtitude, latitude],
            "address": address
        },
        "tp_code": campaignCode,
        "tp_name": campaignName,
        "p_code": pcode,
        "c_id": client,
        "amt_version": campaignVersion,
        "actionVersion": null
    };

    //Clearing recent 'n' months history
    if (toBeDeleted) {
        db.actionHistory_arch.deleteMany({
            "am_accountNo": accountNumber,
            "amtp_takenOn": {
                $gte: fourMonthsAgo,
                $lte: today
            }
        });
    }
    //inserting Action History
    if (toBeInserted) {
        for (let actionType of Object.keys(actionsoi)) {
            let actionTakenType = null;
            let treatmentDate = null;
            if (actionBlock.hasOwnProperty(actionType)) {
                for (let actionTakenOn of actionsoi[actionType]) {
                    var actionObject = actionBlock[actionType];
                    actionObject.amtp_takenOn = new Date(actionTakenOn + "T11:00:59.999+05:30");
                    actionLogs.accessedAt = new Date(actionTakenOn + "T11:00:59.999+05:30");
                    actionLogs.actionTaken = actionObject.amtp_actionTaken;
                    treatmentDate = new Date(actionTakenOn + "T11:00:59.999+05:30");
                    let objID = db.logs.insertOne(actionLogs);
                    actionTakenType = actionObject.amtp_actionTaken;
                    actionObject.logsId = objID.insertedId;
                    switch (actionType) {
                        case "callBackLater":
                            actionObject.amtp_time = new Date(actionTakenOn + "T11:00:59.999+05:30");
                            actionObject.amtp_time.setDate(actionObject.amtp_time.getDate() + 5);
                            actionTime = 532;
                            isRPC = "RPC";
                            break;
                        case "meetingRequest":
                            actionObject.amtp_meetingStartDate = new Date(actionTakenOn + "T11:00:59.999+05:30");
                            actionObject.amtp_meetingEndDate = new Date(actionTakenOn + "T11:00:59.999+05:30");
                            actionObject.amtp_meetingStartDate.setDate(actionObject.amtp_meetingStartDate.getDate() + 5);
                            actionObject.amtp_meetingEndDate.setDate(actionObject.amtp_meetingEndDate.getDate() + 5);
                            actionTime = 644;
                            isRPC = "RPC";
                            break;
                        case "onHold":
                            actionObject.amtp_holdTill = new Date(actionTakenOn);
                            actionObject.amtp_holdTill.setDate(actionObject.amtp_holdTill.getDate() + 5);
                            actionTime = 421;
                            isRPC = "RPC";
                            break;
                        case "ptp":
                        case "ptpBroken":
                        case "ptpKept":
                        case "ptpPartial":
                            actionObject.amtp_toPayOn = new Date(actionTakenOn);
                            actionObject.amtp_followupDate = new Date(actionTakenOn);
                            actionObject.amtp_ptpTakenDate = new Date(actionTakenOn);
                            actionObject.amtp_paymentValidationDate = new Date(actionTakenOn);
                            actionObject.amtp_toPayOn.setDate(actionObject.amtp_toPayOn.getDate() + 5);
                            actionObject.amtp_followupDate.setDate(actionObject.amtp_followupDate.getDate() + 10);
                            actionObject.amtp_paymentValidationDate.setDate(actionObject.amtp_paymentValidationDate.getDate() + 13);
                            actionObject.amtp_ptpStatus = (actionObject.amtp_followupDate < today) ? "INACTIVE" : "ACTIVE";
                            switch (actionType) {
                                case "ptpBroken":
                                    actionObject.amtp_ptpArrStatus = "BROKEN";
                                    break;
                                case "ptpKept":
                                    actionObject.amtp_ptpArrStatus = "KEPT";
                                    break;
                                case "ptpPartial":
                                    actionObject.amtp_ptpArrStatus = "PARTIALLY_KEPT"
                                    break;
                                default:
                                    actionObject.amtp_ptpArrStatus = ""
                                    break;
                            }
                            actionTime = 345;
                            isRPC = "RPC";
                            break;
                        case "arr":
                        case "arrBroken":
                        case "arrKept":
                        case "arrPartial":
                            actionObject.amtp_fromDate = new Date(actionTakenOn);
                            actionObject.amtp_arrangementDate = new Date(actionTakenOn);
                            actionObject.amtp_partPayment[0].amtp_date = new Date(actionTakenOn);
                            actionObject.amtp_followupDate = new Date(actionTakenOn);
                            actionObject.amtp_paymentValidationDate = new Date(actionTakenOn);
                            actionObject.amtp_partPayment[0].amtp_followupDate = new Date(actionTakenOn);
                            actionObject.amtp_partPayment[0].amtp_paymentValidationDate = new Date(actionTakenOn);
                            actionObject.amtp_fromDate.setDate(actionObject.amtp_fromDate.getDate() + 5);
                            actionObject.amtp_partPayment[0].amtp_date.setDate(actionObject.amtp_partPayment[0].amtp_date.getDate() + 5);
                            actionObject.amtp_followupDate.setDate(actionObject.amtp_followupDate.getDate() + 10);
                            actionObject.amtp_paymentValidationDate.setDate(actionObject.amtp_paymentValidationDate.getDate() + 13);
                            actionObject.amtp_partPayment[0].amtp_followupDate.setDate(actionObject.amtp_partPayment[0].amtp_followupDate.getDate() + 10);
                            actionObject.amtp_partPayment[0].amtp_paymentValidationDate.setDate(actionObject.amtp_partPayment[0].amtp_paymentValidationDate.getDate() + 13);
                            actionObject.amtp_arrStatus = (actionObject.amtp_followupDate < today) ? "INACTIVE" : "ACTIVE";
                            switch (actionType) {
                                case "arrBroken":
                                    actionObject.amtp_ptpArrStatus = "BROKEN";
                                    actionObject.amtp_partPayment[0].amtp_ptpArrStatus = "BROKEN";
                                    break;
                                case "arrKept":
                                    actionObject.amtp_ptpArrStatus = "KEPT";
                                    actionObject.amtp_partPayment[0].amtp_ptpArrStatus = "KEPT";
                                    break;
                                case "arrPartial":
                                    actionObject.amtp_ptpArrStatus = "PARTIALLY_KEPT"
                                    actionObject.amtp_partPayment[0].amtp_ptpArrStatus = "PARTIALLY_KEPT";
                                    break;
                                default:
                                    actionObject.amtp_ptpArrStatus = ""
                                    actionObject.amtp_partPayment[0].amtp_ptpArrStatus = "";
                                    break;
                            }
                            actionTime = 345;
                            isRPC = "RPC";
                            break;
                        case "callTerminated":
                            isRPC = "NRPC";
                            break;
                        default: //console.warn("Unknown actionType:", actionType); 

                            actionTime = 543; break;
                    }

                    db.actionHistory_arch.insertOne(actionBlock[actionType]);
                    let dateA = new Date(actionObject.amtp_takenOn);
                    let dateB = new Date(lastActionTakenOn);
                    if ((dateA >= dateB) || isNaN(dateB.getTime())) {
                        lastActionTakenOn = actionObject.amtp_takenOn;
                    }
                    lastActionCCode = actionObject.c_code;
                    lastActionContactStatus = actionObject.amtp_contactStatus;
                    lastActionTaken = actionObject.amtp_actionTaken;
                    lastActionTakenBy = userName;
                    ptpAmount = actionObject.amtp_amount;
                    ptpArrStatus = actionObject.amtp_ptpArrStatus;
                    ptpFollowupDate = actionObject.amtp_followupDate;
                    ptpStatus = actionObject.amtp_ptpStatus;
                    ptpTakenDate = actionObject.amtp_ptpTakenDate;
                    payOn = actionObject.amtp_toPayOn;
                    console.log(lastActionCCode, lastActionContactStatus, lastActionTaken, lastActionTakenBy, lastActionTakenOn, ptpAmount, ptpArrStatus, ptpFollowupDate, ptpStatus, ptpTakenDate, payOn);
                    db.accountMasterTPMapping.updateOne({
                        "am_accountNo": accountNumber
                    }, {
                        $set: {
                            "amtp_lastActionCCode": lastActionCCode,
                            "amtp_lastActionContactStatus": lastActionContactStatus,
                            "amtp_lastActionTaken": lastActionTaken,
                            "amtp_lastActionTakenBy": lastActionTakenBy,
                            "amtp_lastActionTakenOn": lastActionTakenOn,
                            "amtp_ptpAmount": ptpAmount,
                            "amtp_ptpArrStatus": ptpArrStatus,
                            "amtp_ptpFollowupDate": ptpFollowupDate,
                            "amtp_ptpStatus": ptpStatus,
                            "amtp_ptpTakenDate": ptpTakenDate,
                            "amtp_toPayOn": payOn,
                            "amtp_contactStatus": isRPC,
                            "amtp_isActionTaken": "Y"
                        }
                    })
                    let tpTimeSpent = {
                        "tpst_actionTaken": [{
                            "amtp_actionTaken": actionTakenType,
                            "amtp_takenOn": treatmentDate,
                            "amtp_timeTaken": actionTime
                        }],
                        "isDeleted": "N",
                        "updatedAt": null,
                        "updatedBy": null,
                        "deletedAt": null,
                        "deletedBy": null,
                        "tpst_entryTime": treatmentDate,
                        "createdAt": treatmentDate,
                        "am_accountNo": accountNumber,
                        "c_id": client,
                        "p_code": pcode,
                        "tp_code": campaignCode,
                        "e_id": entity,
                        "user_id": agentId,
                        "user_name": userName,
                        "__v": 0,
                        "tpst_totalMins": actionTime
                    };
                    db.treatmentPlanTimeSpent.insertOne(tpTimeSpent);
                }

            }
        }
    }


    //Clearing Future Action History
    db.actionHistory_arch.deleteMany({ "am_accountNo": accountNumber, "amtp_takenOn": { $gte: today } });
};

function delinquncyBucket(accountNumber){
let day;
let month;
let dpd;
let year = 0;
let today = new Date();
let randomDPD = [10, 20, 30, 40, 50,60,70,80,90,10];
let latestDPD = db.accountMaster.findOne({am_accountNo:accountNumber}).am_avdArrDays;
let dd = today.getDate();
let mm = today.getMonth()+1;
let yyyy = today.getFullYear();

let outArr = [];

let yearObj = {
"year" : null,
"months" : []
};

for(let year = 2023;year<=yyyy;year++){
let yearObj = {
"year" : year,
"months" : []
};
yearObj.year = year;
outArr.push(yearObj)

}

for (let yearly of outArr) {

for(let month = 1; month<=12;month++){
    if(yearly.year==yyyy&&month==mm+1){
        
        break;
    }
    let monthObj = {
				"monthVal" : null,
				"maxDpd" : null,
				"maxOsAmt" : 245000,
				"delinquencyCount" : 2,
				"delinquency" : 2,
				"npl" : 0,
				"dates" : []
			};
	monthObj.monthVal=month;
	monthObj.maxDpd = (yearly.year===yyyy && monthObj.monthVal===mm)?latestDPD:randomDPD[Math.floor(Math.random() * randomDPD.length)];
	
	yearly.months.push(monthObj);
}	


for (let monthly of yearly.months) {
let mmax = new Date(yearly.year, monthly.monthVal,0).getDate();

for(let day = 1; day<=31; day++){
    if(day===dd && monthly.monthVal===mm){
    break;
}
if(day>mmax){
    continue;
}
    let dateObj = {
						"dateVal" : latestDPD,
						"osAmt" : 44000,
						"dpd" : latestDPD
					};
	dateObj.dateVal=day;
    monthly.dates.push(dateObj);
}


}
}
db.accountMasterTPMapping.updateOne({am_accountNo:accountNumber},{$set:{amtp_accountHistory:outArr}})

};