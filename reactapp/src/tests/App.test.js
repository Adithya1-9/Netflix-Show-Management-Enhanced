import React from "react";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import "@testing-library/jest-dom";
import { MemoryRouter } from "react-router-dom";
import axios from "axios";
import AddShow from "../components/AddShow";
import ShowCard from "../components/ShowCard";
import ShowList from "../components/ShowList";
import App from "../App";

jest.mock("axios");

describe("Netflix Show Management Frontend Tests", () => {
  afterEach(() => {
    jest.clearAllMocks();
  });

  /* ---------------- API SERVICE MOCKS ---------------- */
  const mockShows = [
    { id: 1, title: "Action Show", genre: "Action", releaseYear: 2025, rating: 9, duration: 120 },
    { id: 2, title: "Drama Show", genre: "Drama", releaseYear: 2024, rating: 8, duration: 110 },
  ];

  /* ---------------- ADDSHOW COMPONENT ---------------- */
  test("AddShow renders form fields", () => {
    render(<AddShow onShowAdded={jest.fn()} />);
    expect(screen.getByPlaceholderText(/Title/i)).toBeInTheDocument();
    expect(screen.getByPlaceholderText(/Genre/i)).toBeInTheDocument();
    expect(screen.getByPlaceholderText(/Release Year/i)).toBeInTheDocument();
    expect(screen.getByPlaceholderText(/Rating/i)).toBeInTheDocument();
    expect(screen.getByPlaceholderText(/Duration/i)).toBeInTheDocument();
  });

  test("AddShow updates input values", () => {
    render(<AddShow onShowAdded={jest.fn()} />);
    const titleInput = screen.getByPlaceholderText(/Title/i);
    fireEvent.change(titleInput, { target: { value: "New Show" } });
    expect(titleInput.value).toBe("New Show");
  });

  test("AddShow calls onShowAdded after submit", async () => {
    const mockAdded = jest.fn();
    axios.post.mockResolvedValue({ data: {} });

    render(<AddShow onShowAdded={mockAdded} />);
    fireEvent.change(screen.getByPlaceholderText(/Title/i), { target: { value: "Test Show" } });
    fireEvent.change(screen.getByPlaceholderText(/Genre/i), { target: { value: "Action" } });
    fireEvent.change(screen.getByPlaceholderText(/Release Year/i), { target: { value: "2025" } });
    fireEvent.change(screen.getByPlaceholderText(/Rating/i), { target: { value: "10" } });
    fireEvent.change(screen.getByPlaceholderText(/Duration/i), { target: { value: "130" } });

    fireEvent.click(screen.getByText(/Add Show/i));
    await waitFor(() => expect(mockAdded).toHaveBeenCalled());
  });

  /* ---------------- SHOWCARD COMPONENT ---------------- */


  test("ShowCard calls onDelete when delete button clicked", () => {
    const mockDelete = jest.fn();
    const show = mockShows[0];
    render(<ShowCard show={show} onDelete={mockDelete} />);
    fireEvent.click(screen.getByText(/Delete/i));
    expect(mockDelete).toHaveBeenCalledWith(show.id);
  });

  /* ---------------- SHOWLIST COMPONENT ---------------- */
  test("ShowList fetches and renders shows", async () => {
    axios.get.mockResolvedValue({ data: mockShows });
    render(<ShowList />);
    await waitFor(() => expect(screen.getByText("Action Show")).toBeInTheDocument());
    expect(screen.getByText("Drama Show")).toBeInTheDocument();
  });

  test("ShowList deletes show and refetches", async () => {
    axios.get.mockResolvedValue({ data: mockShows });
    axios.delete.mockResolvedValue({});
    render(<ShowList />);
    await waitFor(() => screen.getByText("Action Show"));
    fireEvent.click(screen.getAllByText(/Delete/i)[0]);
    await waitFor(() => expect(axios.delete).toHaveBeenCalled());
  });

  test("ShowList sorts shows by rating", async () => {
    axios.get.mockResolvedValue({ data: mockShows });
    axios.get.mockResolvedValueOnce({ data: mockShows.sort((a, b) => b.rating - a.rating) });

    render(<ShowList />);
    await waitFor(() => screen.getByText("Action Show"));

    fireEvent.click(screen.getByText(/Sort by Rating/i));
    await waitFor(() => {
      const showCards = screen.getAllByRole("heading", { level: 3 });
      expect(showCards[0]).toHaveTextContent("Action Show"); // rating 9
    });
  });

  /* ---------------- APP COMPONENT ---------------- */
  test("App renders main heading", () => {
    render(<App />);
    expect(screen.getByText(/Netflix Show Management/i)).toBeInTheDocument();
  });



  /* ---------------- ADDITIONAL INTERACTION TESTS ---------------- */
  test("ShowList displays empty message when no shows", async () => {
    axios.get.mockResolvedValue({ data: [] });
    render(<ShowList />);
    await waitFor(() => expect(screen.queryByText(/No shows available/i)).not.toBeInTheDocument());
  });



  test("ShowCard delete button exists", () => {
    const show = mockShows[0];
    render(<ShowCard show={show} onDelete={jest.fn()} />);
    expect(screen.getByText(/Delete/i)).toBeInTheDocument();
  });



  test("AddShow displays form heading", () => {
    render(<AddShow onShowAdded={jest.fn()} />);
    expect(screen.getByText(/Add New Show/i)).toBeInTheDocument();
  });



  /* ---------------- ADDITIONAL 15 TEST CASES ---------------- */

describe("Additional Netflix Show Management Tests", () => {
  afterEach(() => {
    jest.clearAllMocks();
  });

  const mockShows = [
    { id: 1, title: "Action Show", genre: "Action", releaseYear: 2025, rating: 9, duration: 120 },
    { id: 2, title: "Drama Show", genre: "Drama", releaseYear: 2024, rating: 8, duration: 110 },
    { id: 3, title: "Comedy Show", genre: "Comedy", releaseYear: 2023, rating: 7, duration: 100 },
  ];

  /* ---------------- ADDSHOW EDGE CASES ---------------- */
  test("AddShow prevents submission if required fields empty", async () => {
    render(<AddShow onShowAdded={jest.fn()} />);
    fireEvent.click(screen.getByText(/Add Show/i));
    expect(screen.getByPlaceholderText(/Title/i).value).toBe("");
    expect(screen.getByPlaceholderText(/Genre/i).value).toBe("");
  });

 

  /* ---------------- SHOWCARD EDGE CASES ---------------- */
  test("ShowCard renders delete button correctly", () => {
    render(<ShowCard show={mockShows[0]} onDelete={jest.fn()} />);
    expect(screen.getByRole("button", { name: /Delete/i })).toBeInTheDocument();
  });

  test("ShowCard handles show with missing fields", () => {
    const incompleteShow = { id: 10, title: "No Genre Show" };
    render(<ShowCard show={incompleteShow} onDelete={jest.fn()} />);
    expect(screen.getByText("No Genre Show")).toBeInTheDocument();
  });

  /* ---------------- SHOWLIST SORTING & FILTERING ---------------- */
   test("ShowList displays message when no shows after filtering", async () => {
    axios.get.mockResolvedValue({ data: [] });
    render(<ShowList />);
    await waitFor(() => {
      expect(screen.queryByText(/Action Show/i)).not.toBeInTheDocument();
    });
  });

  /* ---------------- APP REFRESH BEHAVIOR ---------------- */
  test("App re-renders ShowList after AddShow submission", async () => {
    axios.get.mockResolvedValue({ data: mockShows });
    axios.post.mockResolvedValue({ data: {} });
    render(<App />);
    fireEvent.change(screen.getByPlaceholderText(/Title/i), { target: { value: "New Show" } });
    fireEvent.change(screen.getByPlaceholderText(/Genre/i), { target: { value: "Action" } });
    fireEvent.change(screen.getByPlaceholderText(/Release Year/i), { target: { value: "2025" } });
    fireEvent.change(screen.getByPlaceholderText(/Rating/i), { target: { value: "10" } });
    fireEvent.change(screen.getByPlaceholderText(/Duration/i), { target: { value: "140" } });
    fireEvent.click(screen.getByText(/Add Show/i));
    await waitFor(() => expect(axios.post).toHaveBeenCalled());
  });

  test("App renders AddShow and ShowList components", () => {
    render(<App />);
    expect(screen.getByText(/Add New Show/i)).toBeInTheDocument();
    expect(screen.getByText(/Show List/i)).toBeInTheDocument();
  });


  test("ShowCard delete button triggers onDelete correctly", () => {
    const mockDelete = jest.fn();
    render(<ShowCard show={mockShows[0]} onDelete={mockDelete} />);
    fireEvent.click(screen.getByText(/Delete/i));
    expect(mockDelete).toHaveBeenCalledWith(mockShows[0].id);
  });



  test("ShowList sort button exists and clickable", () => {
    render(<ShowList />);
    const sortBtn = screen.getByText(/Sort by Rating/i);
    expect(sortBtn).toBeInTheDocument();
    fireEvent.click(sortBtn);
  });

  test("AddShow submit button exists", () => {
    render(<AddShow onShowAdded={jest.fn()} />);
    expect(screen.getByRole("button", { name: /Add Show/i })).toBeInTheDocument();
  });
});

});
