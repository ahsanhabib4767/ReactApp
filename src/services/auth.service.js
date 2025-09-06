import axios from "axios";

const API_URL = "https://localhost:44382/api";

class AuthService {
  // getAccessToken()
  // {
  //   const token = this.getAccessToken();
  //   return token || "";
  // }
  // getAccessToken() {
  //   console.log(localStorage.getItem('token'));
  //   return localStorage.getItem('token');
  // }
  login(username, password) {
    return new Promise(function(resolve,reject){
      axios
      .post(API_URL + "/Auth/Login", {
        username,
        password
      })
      .then(response => {
        
        if (response.data && response.data.access_token) {
          localStorage.setItem("user", JSON.stringify(response.data));
          localStorage.setItem("username", JSON.stringify(response.data.user));
          localStorage.setItem("token", JSON.stringify(response.data.access_token).slice(1, -1));
         
        }
     
        resolve(response.data);
        
      }).catch(error=>{
        // if (error.response.status === 401) {
        //  console.log(error.response.status);
        //  }
        resolve(reject(error));
    
      })

    })
  
  }
  iniatepayment(ponumber,infavorof,onaccountof,amount,date,month,duration,rate,monthoryear) {
    return new Promise(function(resolve,reject){
      axios
      .post(API_URL + "/ValueInsertNdPrint/DataInsertPO", {
        ponumber,
        infavorof,
        onaccountof,
        amount,
        date,
        month,
        duration,rate,monthoryear
      },{
        headers: {
          Authorization: 'Bearer ' + localStorage.getItem('token')
        }
      })
      .then(response => {
        if (response.data) {
          localStorage.setItem("POdataSaveResponse", JSON.stringify(response.data));
          
        }
        
        resolve(response.data);
        
      }).catch(error=>{
        console.log(error);
        //this.logout();
      })

    })
  
  }
  paymentordercheque(ponumber,infavorof,onaccountof,amount,date) {
    return new Promise(function(resolve,reject){
      axios
      .post(API_URL + "/ValueInsertNdPrint/DataInsertPaymentOdr", {
        ponumber,
        infavorof,
        onaccountof,
        amount,
        date
      },{
        headers: {
          Authorization: 'Bearer ' + localStorage.getItem('token')
        }
      })
      .then(response => {
        if (response.data) {
          localStorage.setItem("POdataSaveResponse", JSON.stringify(response.data));
          
        }
        
        resolve(response.data);
        
      }).catch(error=>{
        console.log(error);
        //this.logout();
      })

    })
  
  }
  mudarabasupersaving(ponumber,onaccountof,amount,date,duration,rate,maturedate) {
    return new Promise(function(resolve,reject){
      axios
      .post(API_URL + "/ValueInsertNdPrint/DataInsertMSSM", {
        ponumber,
        onaccountof,
        amount,
        date,
        duration,rate,maturedate
      },{
        headers: {
          Authorization: 'Bearer ' + localStorage.getItem('token')
        }
      })
      .then(response => {
        if (response.data) {
          localStorage.setItem("POdataSaveResponse", JSON.stringify(response.data));
          
        }
        
        resolve(response.data);
        
      }).catch(error=>{
        console.log(error);
        //this.logout();
      })

    })
  
  }

  // iniatepayment(ponumber,infavorof,onaccountof,amount,date) {
  //   return axios
  //     .post(API_URL + "/ValueInsertNdPrint/DataInsertPO", {
  //       ponumber,
  //       infavorof,
  //       onaccountof,
  //       amount,
  //       date
  //     },{
  //       headers: {
  //         'Content-Type': 'application/json;charset=UTF-8',
  //         'Authorization': 'Bearer ' + this.getAccessToken()
  //     }
  //     })
  //     .then(response => {
  //       localStorage.setItem("responsePO", JSON.stringify(response.data));
  //       // if (response.data) {
  //        //localStorage.setItem("user", JSON.stringify(response.data));
  //       // }
  //       return response.data;
  //     }).catch(err => {
  //       console.log(err);
  //       this.logout();
  //     });
  // }

  logout() {
    localStorage.removeItem("user");
    localStorage.removeItem("responsePO");
    localStorage.removeItem("username");
  }

  register(username, email, password) {
    return axios.post(API_URL + "signup", {
      username,
      email,
      password
    });
  }

  getCurrentUser() {
    return JSON.parse(localStorage.getItem('username'));
  }
  
  
}

export default new AuthService();
