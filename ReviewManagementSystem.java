import java.util.ArrayList;
import java.util.Scanner;
class Review {
    private int id;
    private String customerName;
    private String email;
    private String productName;
    private int rating;
    private String comment;
    private String date;
    public Review(int id, String customerName, String email,
                  String productName, int rating, String comment, String date) {
        this.id = id;
        this.customerName = customerName;
        this.email = email;
        this.productName = productName;
        this.rating = rating;
        this.comment = comment;
        this.date = date;
    }
    public int getId() { return id; }
    public String getCustomerName() { return customerName; }
    public String getEmail() { return email; }
    public String getProductName() { return productName; }
    public int getRating() { return rating; }
    public String getComment() { return comment; }
    public String getDate() { return date; }

    @Override
    public String toString() {
        return "ID: " + id + " | " + customerName + " | " + productName
             + " | Rating: " + rating + "/5 | Date: " + date;
    }
}

class ReviewManager {
    private ArrayList<Review> reviews = new ArrayList<>();
    private int nextId = 1;
    public boolean addReview(String customerName, String email,
                             String productName, int rating, String comment) {
        if (customerName == null || customerName.trim().length() < 2) {
            System.out.println("Error: Customer name is required.");
            return false;
        }
        if (rating < 1 || rating > 5) {
            System.out.println("Error: Rating must be between 1 and 5.");
            return false;
        }
        if (comment == null || comment.trim().length() < 10) {
            System.out.println("Error: Comment must be at least 10 characters.");
            return false;
        }

        String date = java.time.LocalDate.now().toString();
        Review r = new Review(nextId, customerName, email, productName, rating, comment, date);
        nextId++;
        reviews.add(r);
        System.out.println("Review added successfully.");
        return true;
    }

    public void viewReviews() {
        if (reviews.isEmpty()) {
            System.out.println("No reviews available.");
            return;
        }
        for (Review r : reviews) {
            System.out.println(r);
            System.out.println("   Comment: " + r.getComment());
            System.out.println("-----------------------------");
        }
    }

    public boolean deleteReview(int id) {
        for (int i = 0; i < reviews.size(); i++) {
            if (reviews.get(i).getId() == id) {
                reviews.remove(i);
                System.out.println("Review deleted successfully.");
                return true;
            }
        }
        System.out.println("Review not found with ID: " + id);
        return false;
    }

    public int getTotalReviews() {
        return reviews.size();
    }

    public double getAverageRating() {
        if (reviews.isEmpty()) return 0.0;
        int sum = 0;
        for (Review r : reviews) {
            sum += r.getRating();
        }
        return (double) sum / reviews.size();
    }
}

public class ReviewManagementSystem {

    public static void main(String[] args) {

        ReviewManager manager = new ReviewManager();
        Scanner sc = new Scanner(System.in);
        int choice;

        do {
            System.out.println();
            System.out.println("===== Review Management System =====");
            System.out.println("1. Add Review");
            System.out.println("2. View All Reviews");
            System.out.println("3. Delete Review (Admin)");
            System.out.println("4. Show Statistics");
            System.out.println("5. Exit");
            System.out.print("Enter your choice: ");

            choice = sc.nextInt();
            sc.nextLine();

            switch (choice) {
                case 1:
                    System.out.print("Customer Name: ");
                    String name = sc.nextLine();
                    System.out.print("Email Address: ");
                    String email = sc.nextLine();
                    System.out.print("Product / Service Name: ");
                    String product = sc.nextLine();
                    System.out.print("Star Rating (1-5): ");
                    int rating = sc.nextInt();
                    sc.nextLine();
                    System.out.print("Review Comment: ");
                    String comment = sc.nextLine();
                    manager.addReview(name, email, product, rating, comment);
                    break;

                case 2:
                    manager.viewReviews();
                    break;

                case 3:
                    System.out.print("Enter Review ID to delete: ");
                    int id = sc.nextInt();
                    manager.deleteReview(id);
                    break;

                case 4:
                    System.out.println("Total Reviews : " + manager.getTotalReviews());
                    System.out.printf("Average Rating: %.1f / 5\n", manager.getAverageRating());
                    break;

                case 5:
                    System.out.println("Thank you for using Review Management System.");
                    break;

                default:
                    System.out.println("Invalid choice. Please try again.");
            }

        } while (choice != 5);

        sc.close();
    }
}
