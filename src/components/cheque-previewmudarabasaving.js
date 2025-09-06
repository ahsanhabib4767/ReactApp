import React from "react";

import html2pdf from "html2pdf-jspdf2";
import numToWords from 'num-to-words';

class ChequePreviewmudarabasaving extends React.Component {
   
    exportpdf = () => {
        
        const checkPreview = document.getElementById("cheque-previewmudarabasaving");
        // console.log("Export pdf: ", checkPreview);
        html2pdf(checkPreview,{
            jsPDF: { unit: 'in', format: 'letter', orientation: 'landscape' }
        });
        this.props.closeCb();
        
    }

   
    render()
    {
        var converter = require('number-to-words');  
        return (
            <div className="preview-container">
                <div className="preview-content" style={{width: '1200px'}}>
                    
                    <div id="cheque-previewmudarabasaving" className="preview-body">
                        <div className="row" style={{padding: '0 10px'}}>
                            
                            <div className="col-md-10">
                                <table style={{margin: '250px auto', marginLeft:'160px', paddingTop:'50px'}}> 
                                <tr>
                                    <td className="borderClas"></td>
                                    <td className="borderClas" style={{textAlign: 'right' ,paddingLeft:'60px'}}></td>
                                    </tr>
                                <tr>
                                    <td className="borderClas"></td>
                                    <td className="borderClas" style={{textAlign: 'right' ,paddingLeft:'60px'}}></td>
                                    </tr>
                                <tr>
                                    <td className="borderClas"></td>
                                    <td className="borderClas" style={{textAlign: 'right' ,paddingLeft:'50px'}}>{this.props.checkData.date}</td>
                                    </tr>
                                    <tr>
                                    <td className="borderClas" style={{padding:'3px'}}>{this.props.checkData.amount}</td>
                                    <td className="borderClas"></td>
                                    </tr>
                                    <tr>
                                    <td style={{textAlign: 'left' ,paddingLeft:'300px',paddingTop:'10px',paddingBottom:'10px'}} colspan="3" className="borderClas">{this.props.checkData.infavorof}</td>
                                
                                    
                                    </tr>
                                    <tr>
                                    <td style={{textAlign: 'left' ,paddingLeft:'300px',paddingTop:'10px',paddingBottom:'10px'}} colspan="3" className="borderClas">{converter.toWords(this.props.checkData.amount)}</td>
                                    
                                    </tr>
                                    <tr>
                                    <td className="borderClas" style={{textAlign: 'right' ,paddingLeft:'300px',paddingTop:'0px',paddingBottom:'0px'}}>{this.props.checkData.duration}</td>
                                   
                                    </tr>
                                    <tr>
                                    <td width="60%" className="borderClas" style={{textAlign: 'left' ,paddingLeft:'240px'}}>{this.props.checkData.rate}</td>
                                    <td className="borderClas" style={{textAlign: 'left' ,paddingLeft:'10px'}}>{this.props.checkData.maturitydate}</td>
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

export default ChequePreviewmudarabasaving;