import React from "react";
import { render } from "@testing-library/react-native";

import App from "../App";

jest.mock("../app/Screens/PhotoGallery", () => "PhotoGallery");

describe("App snapshot", () => {
  it("matches snapshot for PhotoGallery container", () => {
    const { toJSON } = render(<App />); 
    
    expect(toJSON()).toMatchSnapshot();
  });
});
