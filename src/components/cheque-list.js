import Axios from "axios";
import React from "react";
import { Link } from "react-router-dom";

import Pagination from "./pagination";

class CheckList extends React.Component {
    constructor(props)
    {
        super(props);
        this.recordPerPage = 10;
        this.allProducts = [];

        this.state = {
            products: [],
            totalPage: 1,
            currentPage: 1,
        }
    }

    componentDidMount()
    {
        this.getProducts();
    }

    getProducts = () => {
        Axios.get('https://localhost:44382/api/ValueInsertNdPrint/GetDataPO').then(res =>{
            const products = res.data;
            console.log(res.data);
            let totalPage = Math.ceil(products.length/this.recordPerPage);
            this.allProducts = [...products];
            this.setState({
                products: products,
                totalPage: totalPage
            });
        });
     }

     generateProductRows = () => {
        let products = this.state.products;
        products = products.slice((this.state.currentPage-1)*this.recordPerPage, this.state.currentPage*this.recordPerPage);
        return products.map((product, index) => {
            return (<tr key={index}>
                <td>{product.poNumber}</td>
                <td>{product.inFavorOf}</td>
                <td>{product.onAccountOf}</td>
                <td>{product.amount}</td>
                <td>
                    <Link to={`profile/${product.id}`}>
                        Edit
                    </Link>
                </td>
            </tr>)
        });
    }

    changePage = (pageNumber) => {
        this.setState({
            currentPage: pageNumber
        });
    }

    render()
    {
        return (
            <section>
                <h3>Mudaraba Term Deposit Receipt List</h3>
                <table className="table">
                <thead className="thead-dark">
                    <tr>
                        <th>PO Number</th>
                        <th>In Favor Of</th>
                        <th>On Account of</th>
                        <th>Amount</th>
                        <th>Edit</th>
                    </tr>
                </thead>
                <tbody>
                    {this.generateProductRows()}
                </tbody>
            </table>
                <Pagination key={this.state.totalPage}
                            pageCount={this.state.totalPage}
                            currentPage={this.state.currentPage}
                            changePage={this.changePage}
                />
            </section>
            
        )
    }

}

export default CheckList;