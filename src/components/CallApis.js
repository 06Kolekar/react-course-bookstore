import axios from "axios";
import {
  Button,
  Table,
  bordered,
  Container,
  Input,
  Label,
  Form,
  Row,
  Col,
} from "reactstrap";
import React, { useEffect, useRef, useState } from "react";

const CallApis = () => {
  const [post, setPost] = useState([]);
  useEffect(() => {
    //https://jsonplaceholder.typicode.com/posts
    axios
      .get("http://localhost:8081/books/getBook")
      .then((response) => {
        setPost(response.data);
        // console.log("response",response.data);
      })
      .catch((error) => {
        console.error("Error fetching posts:", error);
      });
  }, []);

  //HandleUpDate JSON Object
  const [isView ,setIsView] = useState(false);
  const formRef = useRef(null); //Create a reference for the form
  const [formtext,setFormText] = useState({
    id:'',
    name:'',
    author:'',
    price:''
  });
  const HandelUpdate = (item) => {

    setFormText({
      id : item.id,
      name : item.name,
      author : item.author,
      price : item.price
    });
    setIsView(true);

    setTimeout(() => {
      formRef.current?.scrollIntoView({ behavior: "smooth" }); //Scroll to form smoothly
  }, 100);
  };

  //Update Value And Send Data to Back End
  const UpdateBook =async(formtext) =>{
    try {
      // const response = await axios.put('${formtext.id}',{
      //   name: formtext.name,
      //   author: formtext.author,
      //   price: formtext.price
      // });
      const response = await axios.put(`http://localhost:8081/books/updateBook`,formtext);
      console.log("Book updated successfully:", response.data);
      alert("Book updated successfully!");
    } catch (error) {
      console.error("Error updating book:", error);
      alert("Failed to update book!");
    }
  };

  //Delet the row
  const HandelDelete = async(id) =>{
    
    try {
      console.log("ID received for deletion:", id);
      await axios.delete(`http://localhost:8081/books/deleteBook/${id}`);
      alert("Book deleted successfully!");
    } catch (error) {
      alert("Book is not deleted");
      console.error("Error deleting book:", error);
    }
    
  };

  return (
    <div className="container-fluid my-2">
      <Container>
        <h2>API Data</h2>
        <Table className="table table-striped" bordered>
          <thead className="text-center">
            <tr>
              <td>id</td>
              {/* <td>title</td> */}
              <td>Name</td>
              <td>Author</td>
              <td>Price</td>
              <td>Update</td>
              <td>Delete</td>
            </tr>
          </thead>
          <tbody className="text-center">
            {post.map((item) => (
              <tr key={item.id}>
                <td>{item.id}</td>
                <td>{item.name}</td>
                <td>{item.author}</td>
                <td>{item.price}</td>
                <td>
                  <Button className="btn btn-warning" onClick={()=> HandelUpdate(item)}>
                    Update
                  </Button>
                </td>
                <td>
                  <Button className="btn btn-danger" onClick={()=> HandelDelete(item.id)}>Delete</Button>
                </td>
              </tr>
            ))}
          </tbody>
        </Table>
        {/* <ul>
        {post.map((item) => (
          <li key={item.id}>{item.title}</li>
        ))}
      </ul> */}
      </Container>

      <div className="container-md w-100 my-5">
        {isView &&(
          <Container fluid ref={formRef}> {/* Add ref to this div */}
          <h1 className="text-center">Update Books</h1>
          <Form>
            <Label>Id</Label>
            <Input type="number" name="id" value={formtext.id} placeholder="id" readOnly/>
            <Label>Name</Label>
            <Input type="text" name="name" value={formtext.name} onChange={(e) => setFormText({ ...formtext,name:e.target.value})} placeholder="name" />
            <Label>Author</Label>
            <Input type="text" name="author" value={formtext.author} onChange={(e => setFormText({...formtext,author:e.target.value}))} placeholder="author" />
            <Label>Price</Label>
            <Input type="number" name="price"value={formtext.price} onChange={(e) => setFormText({ ...formtext,price:e.target.value})} placeholder="price" />
            <Row>
              <Col><Button className="btn btn-warning my-3 w-100" onClick={()=>UpdateBook (formtext)}>Update</Button></Col>
              <Col><Button className="btn btn-danger my-3 w-100" onClick={()=>setIsView(false)}>Clear</Button></Col>
            </Row>
          </Form>
        </Container>
        )}
      </div>
    </div>
  );
};

export default CallApis;
