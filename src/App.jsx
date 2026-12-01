import { BrowserRouter, NavLink, Route, Routes } from "react-router-dom";
import "./App.css";
import UseMemoExample from "./components/UseMemoExample";
import Customer from "./components/Customer";
import 'bootstrap/dist/css/bootstrap.min.css';
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import NavDropdown from 'react-bootstrap/NavDropdown';

function Home() {
    return <main>HOME</main>;
}

function App() {
    return (
        <>
            <BrowserRouter>

                <Navbar expand="lg" className="bg-body-tertiary">
                    <Container>
                        <Navbar.Brand href="#/">ReactExamples</Navbar.Brand>
                        <Nav className="me-auto">
                            <NavDropdown title="React Hooks" id="basic-nav-dropdown">
                                <NavDropdown.Item href="/useMemo">UseMemo</NavDropdown.Item>
                                <NavDropdown.Item href="/customer/John">
                                    UseParams
                                </NavDropdown.Item>
                            </NavDropdown>
                        </Nav>
                    </Container>
                </Navbar>
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/useMemo" element={<UseMemoExample />} />
                    <Route path="/customer/:name" element={<Customer />} />
                </Routes>
            </BrowserRouter>
        </>
    );
}

export default App;
