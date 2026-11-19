import java.util.ArrayList;
import java.util.Scanner;

class Review {
    String userName;
    String userEmail;
    int rating;
    String comment;

    Review(String userName, String userEmail, int rating, String comment) {
        this.userName = userName;
        this.userEmail = userEmail;
        this.rating = rating;
        this.comment = comment;
    }

    void displayReview() {
        String stars = "";
        for (int i = 1; i <= 5; i++) {
            if (i <= rating) {
                stars = stars + "*";
            } else {
                stars = stars + "-";
            }
        }
        System.out.println("Name    : " + userName);
        System.out.println("Email   : " + userEmail);
        System.out.println("Rating  : " + stars + "  (" + rating + "/5)");
        System.out.println("Feedback: " + comment);
    }
}

public class ReviewManagementSystem {

    static ArrayList<Review> reviews = new ArrayList<Review>();

    static double calculateAverage() {
        if (reviews.size() == 0) {
            return 0;
        }
        int total = 0;
        for (int i = 0; i < reviews.size(); i++) {
            total = total + reviews.get(i).rating;
        }
        return (double) total / reviews.size();
    }

    static void addReview(Scanner input) {
        System.out.print("Enter user name : ");
        String name = input.nextLine();

        System.out.print("Enter email ID  : ");
        String email = input.nextLine();

        System.out.print("Enter rating (1-5): ");
        int rating = input.nextInt();
        input.nextLine();

        while (rating < 1 || rating > 5) {
            System.out.print("Invalid rating! Enter a number from 1 to 5: ");
            rating = input.nextInt();
            input.nextLine();
        }

        System.out.print("Enter your feedback: ");
        String comment = input.nextLine();

        Review newReview = new Review(name, email, rating, comment);
        reviews.add(newReview);

        System.out.println("Thank you, " + name + "! Your review was saved.");
    }

    static void showAllReviews() {
        if (reviews.size() == 0) {
            System.out.println("No reviews yet. Add one first!");
            return;
        }
        System.out.println("--------- ALL REVIEWS (" + reviews.size() + ") ---------");
        for (int i = 0; i < reviews.size(); i++) {
            System.out.println("Review #" + (i + 1));
            reviews.get(i).displayReview();
            System.out.println("----------------------------------------");
        }
    }

    static void showStatistics() {
        if (reviews.size() == 0) {
            System.out.println("No reviews yet, so there is no average rating.");
            return;
        }
        System.out.println("Total reviews : " + reviews.size());
        System.out.printf("Average rating: %.1f / 5%n", calculateAverage());
    }

    public static void main(String[] args) {
        Scanner input = new Scanner(System.in);
        boolean running = true;

        System.out.println("=== REVIEW MANAGEMENT SYSTEM (Java Console) ===");
        System.out.println("Reviews are stored in an ArrayList (temporary memory).");

        while (running) {
            System.out.println();
            System.out.println("1. Add a review");
            System.out.println("2. View all reviews");
            System.out.println("3. Show average rating");
            System.out.println("4. Exit");
            System.out.print("Enter your choice: ");

            int choice = input.nextInt();
            input.nextLine();

            if (choice == 1) {
                addReview(input);
            } else if (choice == 2) {
                showAllReviews();
            } else if (choice == 3) {
                showStatistics();
            } else if (choice == 4) {
                running = false;
                System.out.println("Goodbye! The ArrayList is now cleared.");
            } else {
                System.out.println("Invalid choice. Please enter 1, 2, 3 or 4.");
            }
        }
        input.close();
    }
}
