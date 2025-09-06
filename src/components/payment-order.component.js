import React, { Component } from "react";
import { Redirect } from "react-router-dom";
import moment from 'moment'
import AuthService from "../services/auth.service";
import Form from "react-validation/build/form";
import Input from "react-validation/build/input";
import CheckButton from "react-validation/build/button";
import ChequePreviewmudarabasaving from "./cheque-previewmudarabasaving";
import ChequePreviewpo from "./cheque-previewpo";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
const required = value => {
  if (!value) {
    return (
      <div className="alert alert-danger" role="alert">
        This field is required!
      </div>
    );
  }
};
export default class PaymentOrder extends Component {
  constructor(props) {
    super(props);
    this.handleSubmission = this.handleSubmission.bind(this);
    this.onChangePO= this.onChangePO.bind(this);
    this.onChangeInFav = this.onChangeInFav.bind(this);
    this.onChangeAcc = this.onChangeAcc.bind(this);
    this.onChangeAmount = this.onChangeAmount.bind(this);
    this.handleChange = this.handleChange.bind(this);
    this.state = {
      chequeId: props.match.params && props.match.params.id || null,
      username:"",
      ponumber: "",
      infavorof: "",
      onaccountof: "",
      amount: "",
      date:"",

      successful: false,
      message: "",
      redirect: null,
      userReady: false,
      currentUser: { username: "" },
      preveiw: false,
      spreview:false
    };
  }
  onChangePO(e) {
    this.setState({
      ponumber: e.target.value
    });
  }
  onChangeInFav(e) {
    this.setState({
      infavorof: e.target.value
    });
  }
  onChangeAcc(e) {
    this.setState({
      onaccountof: e.target.value
    });
  }
  onChangeAmount(e) {
    this.setState({
      amount: e.target.value
    });
  }
  handleChange(date) {
    var d = moment(date).format('MM/DD/YYYY')
    this.setState({
     
      date: date
    })
   console.log(moment(date).format('MM/DD/YYYY'));
  }
  componentDidMount() {
    console.log("Cheque id: ", this.state.chequeId);
    const currentUser = AuthService.getCurrentUser();

    if (!currentUser) this.setState({ redirect: "/home" });
    this.setState({ currentUser: currentUser, userReady: true });
  }
  handleSubmission(e) {
    e.preventDefault();

    this.setState({
      message: "",
      successful: false
    });

    this.form.validateAll();

    if (this.checkBtn.context._errors.length === 0) {
      AuthService.paymentordercheque(
        this.state.ponumber,this.state.infavorof,this.state.onaccountof,this.state.amount,moment(this.state.date).format('MM/DD/YYYY')).then(
        () => {
          console.log("inside submit",this.state.preveiw);
          // this.props.history.push("/profile");
          // window.location.reload();
          this.setState({
            spreview: true
          });
        },
        error => {
          const resMessage =
            (error.response &&
              error.response.data &&
              error.response.data.message) ||
            error.message ||
            error.toString();

          this.setState({
            loading: false,
            message: resMessage
          });
        }
      );
    } else {
      this.setState({
        loading: false
      });
    }
  }
  closePreview = () => {
    
    this.setState({
      spreview: false
    },this.resetForm
    );
  }

  resetForm = () => {
    this.setState({
      username:"",
      ponumber: "",
      infavorof: "",
      onaccountof: "",
      amount: "",
      date:"",
    })
  }

  
  render() {
    // if (this.state.redirect) {
    //   return <Redirect to={this.state.redirect} />
    // }
console.log(this.state.preveiw);
    const { currentUser } = this.state;

    return (
      <div className="container">
      <div className="row">
      <div className="col-md-8">
      <h3>Payorder Receipt</h3>
        <Form onSubmit={this.handleSubmission} ref={c => {
              this.form = c;
            }}>
          <div className="form-group">
            <label htmlFor="name">PO Number(RN)</label>
            <Input
              type="text"
              className="form-control"
              value={this.state.ponumber}
              onChange={this.onChangePO}
              validations={[required]}
              name="name"/>
          </div>
          <div className="form-group">
            <label htmlFor="name">In Favor Of</label>
            <Input
              type="text"
              className="form-control"
              value={this.state.infavorof}
              onChange={this.onChangeInFav}
              validations={[required]}
              name="name"/>
          </div>
          <div className="form-group">
            <label htmlFor="name">On Account of</label>
            <Input
              type="text"
              className="form-control"
              value={this.state.onaccountof}
              onChange={this.onChangeAcc}
              validations={[required]}
              name="name"/>
          </div>
          <div className="form-group">
            <label htmlFor="name">Amount</label>
            <Input
              type="number"
              onKeyDown={e => /[\+\-\.\,]$/.test(e.key) && e.preventDefault()}
              className="form-control"
              value={this.state.amount}
              onChange={this.onChangeAmount}
              validations={[required]}
              name="name"/>
          </div>
          <div className="form-group">
            <label htmlFor="name">Cheque Date</label>
            <DatePicker
            className = "form-control"
              selected={ this.state.date }
              onChange={ this.handleChange }
              name="date"
              dateFormat="MM/dd/yyyy"
          />
          </div>
          <div className="form-group">
            <button className="btn btn-danger btn-block" disabled={this.state.loading}>
              {this.state.loading && (
                <span className="spinner-border spinner-border-sm"></span>
              )}
              <span>Submit</span>
            </button>
          </div>
          <p>
        {/* <strong>Seeed:</strong> {currentUser.access_token} */}
      </p>
          {this.state.message && (
              <div className="form-group">
                <div
                  className={
                    this.state.successful
                      ? "alert alert-success"
                      : "alert alert-danger"
                  }
                  role="alert"
                >
                  {this.state.message}
                </div>
              </div>
            )}
          <CheckButton style={{ display: "none" }} ref={c => {
                this.checkBtn = c;
              }} />
        </Form>

        { this.state.spreview
        ? <ChequePreviewpo
            closeCb = {this.closePreview}
            
            checkData={{ponumber: this.state.ponumber, infavorof: this.state.infavorof,amount:this.state.amount,date:moment(this.state.date).format('MM/DD/YYYY'),onaccountof:this.state.onaccountof}}
          />
        : null}
       
      </div>
      </div>
      </div>
    );
  
  }
}
