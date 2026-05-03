import User from "../models/User.js";

export async function syncUser(req, res) {
  try {
    const { id, firstName, lastName, emailAddresses, imageUrl } = req.body;

    let user = await User.findOne({ clerkId: id });

    if (!user) {
      user = await User.create({
        clerkId: id,
        name: `${firstName || ""} ${lastName || ""}`.trim(),
        email: emailAddresses?.[0]?.emailAddress || "",
        profileImage: imageUrl || "",
      });
    }

    res.status(200).json({
      success: true,
      user,
    });
  } catch (error) {
    console.log("Error in syncUser:", error.message);
    res.status(500).json({ message: "Internal Server Error" });
  }
}