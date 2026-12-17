
import { describe, it, expect, beforeEach, afterEach, vi } from "vitest";
import {
  render,
  screen,
  fireEvent,
  act,
} from "@testing-library/react";
import "@testing-library/jest-dom/vitest";
import { MemoryRouter, Routes, Route } from "react-router-dom";

// ============================================
// MOCKS
// ============================================

vi.mock("./pages/Onboarding.module.css", () => ({
  default: new Proxy({}, { get: (_, key) => key }),
}));

vi.mock("./pages/Write.module.css", () => ({
  default: new Proxy({}, { get: (_, key) => key }),
}));

vi.mock("./pages/Stories.module.css", () => ({
  default: new Proxy({}, { get: (_, key) => key }),
}));

vi.mock("./pages/Sanctuary.module.css", () => ({
  default: new Proxy({}, { get: (_, key) => key }),
}));

vi.mock("./features/writing/TiptapEditor", () => ({
  default: ({ content, onChange }) => (
    <textarea
      aria-label="Story content"
      value={content}
      onChange={(e) => onChange(e.target.value)}
    />
  ),
}));

vi.mock("./pages/TheUnsent", () => ({
  default: () => <h1>The Unsent Sanctuary</h1>,
}));

vi.mock("./pages/GoldenHour", () => ({
  default: () => <h1>Golden Hour Sanctuary</h1>,
}));

vi.mock("./pages/TheOvergrown", () => ({
  default: () => <h1>The Overgrown Sanctuary</h1>,
}));

vi.mock("./pages/BlueHour", () => ({
  default: () => <h1>Blue Hour Sanctuary</h1>,
}));

vi.mock("./pages/SomewhereElse", () => ({
  default: () => <h1>Somewhere Else Sanctuary</h1>,
}));

vi.mock("./api", () => ({
  default: "http://localhost:5000",
}));

// ============================================
// COMPONENT IMPORTS
// ============================================

import Onboarding from "./pages/Onboarding";
import Write from "./pages/Write";
import Stories from "./pages/Stories";
import Sanctuary from "./pages/Sanctuary";

// ============================================
// TEST HELPERS
// ============================================

function renderPage(component, path = "/") {
  return render(
    <MemoryRouter initialEntries={[path]}>
      {component}
    </MemoryRouter>
  );
}

function renderSanctuary(path) {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <Routes>
        <Route
          path="/sanctuaries/:id"
          element={<Sanctuary />}
        />
      </Routes>
    </MemoryRouter>
  );
}

beforeEach(() => {
  localStorage.clear();
  vi.restoreAllMocks();
});

afterEach(() => {
  vi.useRealTimers();
});

// ============================================
// 1. ONBOARDING TESTS
// ============================================

describe("ONBOARDING TESTS", () => {
  it("TC01 - Displays the first onboarding question", () => {
    renderPage(<Onboarding />, "/onboarding");

    expect(
      screen.getByText("What's your favourite colour?")
    ).toBeInTheDocument();
  });

  it("TC02 - Allows selecting a favourite colour", () => {
    renderPage(<Onboarding />);

    fireEvent.click(
      screen.getByRole("button", { name: /midnight/i })
    );

    expect(
      screen.getByRole("button", { name: /that's me/i })
    ).toBeEnabled();
  });

  it("TC03 - Moves to the next question after selecting an answer", () => {
    renderPage(<Onboarding />);

    fireEvent.click(
      screen.getByRole("button", { name: /rose/i })
    );

    fireEvent.click(
      screen.getByRole("button", { name: /that's me/i })
    );

    expect(
      screen.getByText("What's your favourite ice cream flavour?")
    ).toBeInTheDocument();
  });

  it("TC04 - Allows returning to the previous question", () => {
    renderPage(<Onboarding />);

    fireEvent.click(
      screen.getByRole("button", { name: /midnight/i })
    );

    fireEvent.click(
      screen.getByRole("button", { name: /that's me/i })
    );

    fireEvent.click(
      screen.getByRole("button", { name: /back/i })
    );

    expect(
      screen.getByText("What's your favourite colour?")
    ).toBeInTheDocument();
  });

  it("TC05 - Allows selecting something else as a colour", () => {
    renderPage(<Onboarding />);

    const option = screen.getByRole("button", {
      name: /something else/i,
    });

    fireEvent.click(option);

    expect(option).toHaveClass("selected");
  });

  it("TC06 - Allows skipping onboarding questions", () => {
    renderPage(<Onboarding />);

    fireEvent.click(
      screen.getByRole("button", { name: /^skip$/i })
    );

    expect(
      screen.getByText("What's your favourite ice cream flavour?")
    ).toBeInTheDocument();
  });

  it("TC07 - Saves the onboarding profile and navigates home", () => {
    render(
      <MemoryRouter initialEntries={["/onboarding"]}>
        <Routes>
          <Route path="/onboarding" element={<Onboarding />} />
          <Route path="/home" element={<h1>Home Page</h1>} />
        </Routes>
      </MemoryRouter>
    );

    for (let i = 0; i < 8; i++) {
      fireEvent.click(
        screen.getByRole("button", { name: /^skip$/i })
      );
    }

    expect(
      screen.getByText("Home Page")
    ).toBeInTheDocument();

    expect(
      JSON.parse(localStorage.getItem("writersCommProfile"))
    ).toEqual({});
  });
});

// ============================================
// 2. WRITE PAGE TESTS
// ============================================

describe("WRITE PAGE TESTS", () => {
  it("TC08 - Displays the writing page", () => {
    renderPage(<Write />, "/write");

    expect(
      screen.getByPlaceholderText("Untitled")
    ).toBeInTheDocument();
  });

  it("TC09 - Restores a previously saved draft", () => {
    localStorage.setItem(
      "writersCommDraft",
      JSON.stringify({
        title: "My old story",
        content: "Some saved words",
      })
    );

    renderPage(<Write />);

    expect(
      screen.getByPlaceholderText("Untitled")
    ).toHaveValue("My old story");

    expect(
      screen.getByLabelText("Story content")
    ).toHaveValue("Some saved words");
  });

  it("TC10 - Automatically saves the draft after 700ms", async () => {
    vi.useFakeTimers();

    renderPage(<Write />);

    fireEvent.change(
      screen.getByPlaceholderText("Untitled"),
      { target: { value: "My new story" } }
    );

    fireEvent.change(
      screen.getByLabelText("Story content"),
      { target: { value: "Hello world" } }
    );

    await act(async () => {
      vi.advanceTimersByTime(701);
    });

    const draft = JSON.parse(
      localStorage.getItem("writersCommDraft")
    );

    expect(draft.title).toBe("My new story");
    expect(draft.content).toBe("Hello world");
    expect(draft.updatedAt).toBeTruthy();
  });

  it("TC11 - Calculates word and character counts", () => {
    renderPage(<Write />);

    fireEvent.change(
      screen.getByLabelText("Story content"),
      { target: { value: "one two three" } }
    );

    expect(screen.getByText("3 words")).toBeInTheDocument();
    expect(screen.getByText("13 characters")).toBeInTheDocument();
  });

  it("TC12 - Keeps the draft when clearing is cancelled", () => {
    vi.spyOn(window, "confirm").mockReturnValue(false);

    renderPage(<Write />);

    fireEvent.change(
      screen.getByPlaceholderText("Untitled"),
      { target: { value: "Important draft" } }
    );

    fireEvent.click(
      screen.getByRole("button", { name: /clear draft/i })
    );

    expect(
      screen.getByPlaceholderText("Untitled")
    ).toHaveValue("Important draft");
  });

  it("TC13 - Clears the draft after confirmation", () => {
    vi.spyOn(window, "confirm").mockReturnValue(true);

    localStorage.setItem(
      "writersCommDraft",
      JSON.stringify({
        title: "Old title",
        content: "Old content",
      })
    );

    renderPage(<Write />);

    fireEvent.click(
      screen.getByRole("button", { name: /clear draft/i })
    );

    expect(
      screen.getByPlaceholderText("Untitled")
    ).toHaveValue("");

    expect(
      localStorage.getItem("writersCommDraft")
    ).toBeNull();
  });

  it("TC14 - Disables publishing when the title or content is empty", () => {
    renderPage(<Write />);

    expect(
      screen.getByRole("button", { name: /publish/i })
    ).toBeDisabled();
  });

  it("TC15 - Prevents publishing without a writer name", async () => {
    localStorage.setItem(
      "writersCommCurrentUser",
      "writer@example.com"
    );

    localStorage.setItem(
      "writersCommUsers",
      JSON.stringify({
        "writer@example.com": { name: "" },
      })
    );

    const alertSpy = vi.spyOn(window, "alert").mockImplementation(() => {});
    const fetchSpy = vi.spyOn(globalThis, "fetch");

    renderPage(<Write />);

    fireEvent.change(
      screen.getByPlaceholderText("Untitled"),
      { target: { value: "My story" } }
    );

    fireEvent.change(
      screen.getByLabelText("Story content"),
      { target: { value: "My story content" } }
    );

    fireEvent.click(
      screen.getByRole("button", { name: /publish/i })
    );

    fireEvent.click(
      screen.getByRole("button", { name: /publish story/i })
    );

    expect(alertSpy).toHaveBeenCalled();
    expect(fetchSpy).not.toHaveBeenCalled();
  });

  it("TC16 - Publishes a story successfully", async () => {
    localStorage.setItem(
      "writersCommCurrentUser",
      "writer@example.com"
    );

    localStorage.setItem(
      "writersCommUsers",
      JSON.stringify({
        "writer@example.com": { name: "A Writer" },
      })
    );

    const fetchSpy = vi.spyOn(globalThis, "fetch").mockResolvedValue({
      ok: true,
      json: async () => ({ id: 1 }),
    });

    renderPage(<Write />, "/write");

    fireEvent.change(
      screen.getByPlaceholderText("Untitled"),
      { target: { value: "My story" } }
    );

    fireEvent.change(
      screen.getByLabelText("Story content"),
      { target: { value: "A story worth sharing" } }
    );

    fireEvent.click(
      screen.getByRole("button", { name: /publish/i })
    );

    fireEvent.click(
      screen.getByRole("button", { name: /publish story/i })
    );

    expect(
      await screen.findByText("THE STORY IS OUT THERE")
    ).toBeInTheDocument();

    expect(fetchSpy).toHaveBeenCalledWith(
      expect.stringContaining("/api/stories"),
      expect.objectContaining({
        method: "POST",
      })
    );

    expect(
      localStorage.getItem("writersCommDraft")
    ).toBeNull();
  });
});

// ============================================
// 3. STORIES PAGE TESTS
// ============================================

describe("STORIES PAGE TESTS", () => {
  it("TC17 - Displays the loading message", () => {
    vi.spyOn(globalThis, "fetch").mockReturnValue(
      new Promise(() => {})
    );

    renderPage(<Stories />);

    expect(
      screen.getByText("Gathering stories...")
    ).toBeInTheDocument();
  });

  it("TC18 - Displays stories received from the API", async () => {
    vi.spyOn(globalThis, "fetch").mockResolvedValue({
      ok: true,
      json: async () => [
        {
          id: 1,
          title: "A Beautiful Thought",
          content: "A story about life.",
          author: "Writer One",
          publishedAt: "2026-12-10",
        },
      ],
    });

    renderPage(<Stories />);

    expect(
      await screen.findByText("A Beautiful Thought")
    ).toBeInTheDocument();

    expect(
      screen.getByText("Writer One")
    ).toBeInTheDocument();
  });

  it("TC19 - Displays an empty state when there are no stories", async () => {
    vi.spyOn(globalThis, "fetch").mockResolvedValue({
      ok: true,
      json: async () => [],
    });

    renderPage(<Stories />);

    expect(
      await screen.findByText("Nothing here just yet.")
    ).toBeInTheDocument();
  });

  it("TC20 - Displays an error when the API request fails", async () => {
    vi.spyOn(globalThis, "fetch").mockRejectedValue(
      new Error("Network error")
    );

    const consoleSpy = vi.spyOn(console, "error").mockImplementation(() => {});

    renderPage(<Stories />);

    expect(
      await screen.findByText(
        "The stories couldn't be reached. Please try again."
      )
    ).toBeInTheDocument();

    consoleSpy.mockRestore();
  });

  it("TC21 - Displays stories in newest-first order", async () => {
    vi.spyOn(globalThis, "fetch").mockResolvedValue({
      ok: true,
      json: async () => [
        {
          id: 1,
          title: "Older Story",
          content: "Old content",
          publishedAt: "2026-01-01",
        },
        {
          id: 2,
          title: "Newer Story",
          content: "New content",
          publishedAt: "2026-12-10",
        },
      ],
    });

    renderPage(<Stories />);

    const newer = await screen.findByText("Newer Story");
    const older = screen.getByText("Older Story");

    expect(
      newer.compareDocumentPosition(older) &
      Node.DOCUMENT_POSITION_FOLLOWING
    ).toBeTruthy();
  });

  it("TC22 - Links each story to its details page", async () => {
    vi.spyOn(globalThis, "fetch").mockResolvedValue({
      ok: true,
      json: async () => [
        {
          id: 42,
          title: "My Story",
          content: "Some content",
          publishedAt: "2026-12-10",
        },
      ],
    });

    renderPage(<Stories />);

    const storyLink = await screen.findByRole("link", {
      name: "My Story",
    });

    expect(storyLink).toHaveAttribute("href", "/stories/42");
  });
});

// ============================================
// 4. SANCTUARY PAGE TESTS
// ============================================

describe("SANCTUARY PAGE TESTS", () => {
  it("TC23 - Displays the Rain Room", () => {
    renderSanctuary("/sanctuaries/rain-room");

    expect(screen.getByText("Rain Room")).toBeInTheDocument();
  });

  it("TC24 - Opens The Unsent sanctuary", () => {
    renderSanctuary("/sanctuaries/the-unsent");

    expect(
      screen.getByText("The Unsent Sanctuary")
    ).toBeInTheDocument();
  });

  it("TC25 - Opens Golden Hour sanctuary", () => {
    renderSanctuary("/sanctuaries/golden-hour");

    expect(
      screen.getByText("Golden Hour Sanctuary")
    ).toBeInTheDocument();
  });

  it("TC26 - Opens The Overgrown sanctuary", () => {
    renderSanctuary("/sanctuaries/the-overgrown");

    expect(
      screen.getByText("The Overgrown Sanctuary")
    ).toBeInTheDocument();
  });

  it("TC27 - Opens Blue Hour sanctuary", () => {
    renderSanctuary("/sanctuaries/blue-hour");

    expect(
      screen.getByText("Blue Hour Sanctuary")
    ).toBeInTheDocument();
  });

  it("TC28 - Opens Somewhere Else sanctuary", () => {
    renderSanctuary("/sanctuaries/somewhere-else");

    expect(
      screen.getByText("Somewhere Else Sanctuary")
    ).toBeInTheDocument();
  });

  it("TC29 - Displays a not-found message for an invalid sanctuary", () => {
    renderSanctuary("/sanctuaries/unknown");

    expect(
      screen.getByText("THIS PLACE HAS NOT BEEN FOUND")
    ).toBeInTheDocument();
  });

  it("TC30 - Restores saved Rain Room writing", async () => {
    localStorage.setItem(
      "sanctuary-rain-room",
      JSON.stringify({
        title: "Rainy Thoughts",
        content: "A quiet evening",
      })
    );

    renderSanctuary("/sanctuaries/rain-room");

    expect(
      await screen.findByDisplayValue("Rainy Thoughts")
    ).toBeInTheDocument();

    expect(
      screen.getByLabelText("Story content")
    ).toHaveValue("A quiet evening");
  });

  it("TC31 - Updates Rain Room writing", async () => {
    renderSanctuary("/sanctuaries/rain-room");

    fireEvent.change(
      await screen.findByLabelText("Writing title"),
      { target: { value: "A rainy day" } }
    );

    expect(
      screen.getByLabelText("Writing title")
    ).toHaveValue("A rainy day");
  });
});
