import React from "react";

import html2pdf from "html2pdf-jspdf2";
import numToWords from 'num-to-words';

class ChequePreviewpo extends React.Component {
   
    exportpdf = () => {
        
        const checkPreview = document.getElementById("cheque-previewpo");
        // console.log("Export pdf: ", checkPreview);
        html2pdf(checkPreview,{
            jsPDF: { unit: 'in', format: 'letter', orientation: 'landscape' }
        });
       
        this.props.closeCb();
    }
    //closeModal(e) {
       // if(e.target.id === "cheque-previewpo") {
       //   this.setState({show: false})
        //}
      //}
   
    render()
    {
        var converter = require('number-to-words');  
        return (
            <div className="preview-container">
                <div className="preview-content" style={{width: '1200px'}}>
                    
                    <div id="cheque-previewpo" className="preview-body">
                    <div className="row" style={{marginTop: '35px'}}>
                            <div className="col-md-4">
                                <table style={{margin: '280px auto'}}> 
                                <tr><td style={{padding: '0px '}}  className="borderClas"></td></tr>
                                    <tr><td className="borderClas" style={{textAlign:'right' ,paddingRight:'80px'}}>{this.props.checkData.date}</td></tr>
                                    <tr><td style={{textAlign:'right' ,paddingRight:'60px'}}className="borderClas"></td></tr>
                                   
                                    <tr>  <td className="borderClas" style={{textAlign:'right',paddingRight:'60px'}}>{this.props.checkData.name}</td></tr>
                                  
                                    <tr><td className="borderClas" style={{textAlign:'right' ,paddingRight:'40px',paddingTop: '20px '}}>{this.props.checkData.amount}</td></tr>
                                    <tr> <td className="borderClas" style={{textAlign:'right' ,paddingRight:'40px',paddingTop: '0px '}}>{this.props.checkData.onaccountof}</td></tr>
                                </table>
                            </div>
                            <div className="col-md-8">
                                <table style={{margin: '250px auto'}}> 
                                <tr>
                                    <td className="borderClas"></td>
                                    <td className="borderClas"></td>
                                    <td style={{letterSpacing:'5px'}} className="borderClas">{this.props.checkData.date}</td>
                                    </tr>
                                <tr>
                                    <td className="borderClas"></td>
                                    <td className="borderClas"></td>
                                    <td className="borderClas"></td>
                                    </tr>
                                    <tr>
                                    <td className="borderClas">{this.props.checkData.name}</td>
                                    <td className="borderClas"></td>
                                    <td className="borderClas"></td>
                                    </tr>
                                    <tr>
                                    <td style={{textAlign: 'left' ,paddingLeft:'100px'}} className="borderClas">{converter.toWords(this.props.checkData.amount)}</td>
                                    <td className="borderClas"></td>
                                    <td className="borderClas">{this.props.checkData.amount}</td>
                                    </tr>
                                    <tr>
                                    <td style={{textAlign: 'left' ,paddingLeft:'120px'}} colspan="3" className="borderClas">{this.props.checkData.onaccountof}</td>
                                    
                                    </tr>
                                    <tr>
                                    <td className="borderClas"></td>
                                    <td className="borderClas"></td>
                                    <td className="borderClas"></td>
                                    </tr>
                                </table>
                            </div>
                        </div>
                      </div>

                   <div className="preview-footer">
                        <button className="btn btn-danger"
                         onClick={this.props.closeCb}>
                            Cancel
                        </button>
                        <button className="btn btn-success" onClick={this.exportpdf}>
                            Export
                        </button> 
                    </div>
                </div> 
            </div>
        )
    }
}

export default ChequePreviewpo;