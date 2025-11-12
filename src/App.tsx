import React from "react";
import "./App.css";
import productImg from "./assets/images/product.jpg";

import { Button } from "./components/Button";
import { Label } from "./components/Label";
import { TextInput } from "./components/Text";
import { Dropdown } from "./components/Dropdown";
import { Radio } from "./components/Radio";
import { Image } from "./components/Image";
import { Hero } from "./components/Hero";
import { Card } from "./components/Card";
import {
  Table,
  TableHeader,
  TableRow,
  TableCell,
  TableFooter,
} from "./components/Table";

function App() {
  return (
    <div className="App">
      <Hero
        title="Reuseable UI Components"
        subtitle="Beautiful, reusable, accessible React UI elements"
      />

      <div className="section">
        <h2>Overview</h2>
        <div className="grid-3">
          <Card title="Forms" subtitle="Inputs, labels, dropdowns">
            Create clear and intuitive input layouts.
          </Card>
          <Card title="Buttons" subtitle="Call-to-action styles">
            Actions and interactions done right.
          </Card>
          <Card title="Display" subtitle="Tables, Cards, Images">
            Present information beautifully.
          </Card>
        </div>
      </div>

      <div className="section">
        <h2>Form Components</h2>

        <div className="preview-group">
          <Label text="Full Name" />
          <TextInput placeholder="Enter your full name" />
        </div>

        <div className="preview-group">
          <Dropdown
            label="Select Country"
            options={["Canada", "Nigeria", "USA"]}
          />
        </div>

        <div className="preview-group">
          <Radio label="Subscribe to newsletter" name="sub" value="yes" />
        </div>
      </div>

      <div className="section">
        <h2>Buttons</h2>

        <div className="preview-group">
          <Button label="Primary Action" />
        </div>

        <div className="preview-group">
          <Button label="Disabled State" disabled />
        </div>
      </div>

      <div className="section">
        <h2>Card Component</h2>

        <Card title="Welcome!">
          Build consistent UI blocks using card layouts. Organize content
          visually and clearly.
        </Card>
      </div>

      <h2>Image Component</h2>
      <Card title="Featured Product">
        <Image src={productImg} alt="Product Display" width="200px" />
        <p style={{ marginTop: "8px" }}>Modern Wireless Headphones</p>
      </Card>

      <div className="section">
        <h2>Table Component</h2>

        <Table>
          <TableHeader columns={["Name", "Role"]} />
          <tbody>
            <TableRow>
              <TableCell>John</TableCell>
              <TableCell>Software Developer</TableCell>
            </TableRow>
            <TableRow>
              <TableCell>Mike</TableCell>
              <TableCell>Tester</TableCell>
            </TableRow>
          </tbody>
          <TableFooter text="Demo table — Akintayo UI v1.0" />
        </Table>
      </div>

      <div style={{ textAlign: "center", padding: "30px", color: "#555" }}>
        © {new Date().getFullYear()} Akintayo UI Library — Built with React &
        Storybook
      </div>
    </div>
  );
}

export default App;
