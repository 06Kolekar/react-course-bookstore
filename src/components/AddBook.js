import axios from "axios";
import React, { useState } from "react";
import { Button, Container, Form, Input, Row } from "reactstrap";

const AddBook = () => {
  // State for form data
  const [formdata, setFormdata] = useState({
    id: "",
    name: "",
    author: "",
    price: "",
  });

  // Handle input change
  const HandleChange = (e) => {
    const { name, value } = e.target;
    setFormdata({ ...formdata, [name]: value });
  };

  // Handle form submission
  const HandleSubmit = async (e) => {
    e.preventDefault();  // Prevent page reload

    try {
      const response = await axios.post("http://localhost:8081/books/addBook", formdata);
      alert("Book added successfully!");
      console.log("Response:", response.data);

      // Reset form after submission
      setFormdata({ id: "", name: "", author: "", price: "" });
    } catch (error) {
      console.error("Error adding book:", error);
      alert("Failed to add book.");
    }
  };

  return (
    <div>
      <h1>Add Book</h1>
      <Container>
        <Form onSubmit={HandleSubmit}>
          <Row>
            <Input
              type="number"
              name="id"
              value={formdata.id}
              onChange={HandleChange}
              placeholder="Enter ID"
              required
            />
          </Row>
          <Row>
            <Input
              type="text"
              name="name"
              value={formdata.name}
              onChange={HandleChange}
              placeholder="Enter Book Name"
              required
            />
          </Row>
          <Row>
            <Input
              type="text"
              name="author"
              value={formdata.author}
              onChange={HandleChange}
              placeholder="Enter Author Name"
              required
            />
          </Row>
          <Row>
            <Input
              type="number"
              name="price"
              value={formdata.price}
              onChange={HandleChange}
              placeholder="Enter Price"
              required
            />
          </Row>
          <Row>
            <Button type="submit">Submit</Button>
          </Row>
        </Form>
      </Container>
    </div>
  );
};

export default AddBook;
