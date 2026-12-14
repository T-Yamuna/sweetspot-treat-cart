import { QueryClient } from "@tanstack/react-query";
import { createRouter, rootRouteId, RouterProvider } from "@tanstack/react-router";
import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { routeTree } from "@/routeTree.gen";

function makeRouter() {
  return createRouter({ routeTree, context: { queryClient: new QueryClient() } });
}

// Match routes without running loaders or rendering: loaders may need a server or
// network the test run lacks, and jsdom never loads the stylesheets React waits on.
describe("App routing", () => {
  it("matches a page for / instead of falling back to not found", () => {
    const router = makeRouter();

    const matches = router.matchRoutes("/");

    expect(matches.at(-1)?.routeId).not.toBe(rootRouteId);
  });

  it("shows only non-functional product buttons with no cart or purchasing controls", async () => {
    const router = makeRouter();
    await router.load();
    render(<RouterProvider router={router} />);

    const productButtons = await screen.findAllByRole("button", { name: "View Product" });
    expect(productButtons).toHaveLength(4);
    expect(screen.queryByRole("button", { name: /cart|order now|checkout/i })).not.toBeInTheDocument();

    fireEvent.click(productButtons[0]!);
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(screen.queryByText(/total|items selected|added to/i)).not.toBeInTheDocument();
  });
});
