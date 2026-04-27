import Address from "../model/address.js";

// Add Address
export const addAddress = async (req, res) => {
  try {
    const {
      user,
      fullName,
      mobileNumber,
      pincode,
      houseNo,
      area,
      landmark,
      city,
      state,
      addressType,
      isDefault,
    } = req.body;

    if (
      !user ||
      !fullName ||
      !mobileNumber ||
      !pincode ||
      !houseNo ||
      !area ||
      !city ||
      !state
    ) {
      return res.status(400).json({
        message: "All required fields are mandatory",
      });
    }

    if (isDefault) {
      await Address.updateMany({ user }, { isDefault: false });
    }

    const address = await Address.create({
      user,
      fullName,
      mobileNumber,
      pincode,
      houseNo,
      area,
      landmark,
      city,
      state,
      addressType,
      isDefault,
    });

    res.status(201).json({
      message: "Address added successfully",
      address,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      message: "Server error",
    });
  }
};

// Get All Addresses of User
export const getUserAddresses = async (req, res) => {
  try {
    const { userId } = req.params;

    const addresses = await Address.find({ user: userId }).sort({
      isDefault: -1,
      createdAt: -1,
    });

    res.status(200).json(addresses);
  } catch (error) {
    console.log(error);
    res.status(500).json({
      message: "Server error",
    });
  }
};

// Get Single Address
export const getSingleAddress = async (req, res) => {
  try {
    const { id } = req.params;

    const address = await Address.findById(id);

    if (!address) {
      return res.status(404).json({
        message: "Address not found",
      });
    }

    res.status(200).json(address);
  } catch (error) {
    console.log(error);
    res.status(500).json({
      message: "Server error",
    });
  }
};

// Update Address
export const updateAddress = async (req, res) => {
  try {
    const { id } = req.params;
    const {
      user,
      fullName,
      mobileNumber,
      pincode,
      houseNo,
      area,
      landmark,
      city,
      state,
      addressType,
      isDefault,
    } = req.body;

    const oldAddress = await Address.findById(id);

    if (!oldAddress) {
      return res.status(404).json({
        message: "Address not found",
      });
    }

    if (isDefault) {
      await Address.updateMany({ user: oldAddress.user }, { isDefault: false });
    }

    const address = await Address.findByIdAndUpdate(
      id,
      {
        user,
        fullName,
        mobileNumber,
        pincode,
        houseNo,
        area,
        landmark,
        city,
        state,
        addressType,
        isDefault,
      },
      { new: true }
    );

    res.status(200).json({
      message: "Address updated successfully",
      address,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      message: "Server error",
    });
  }
};

// Delete Address
export const deleteAddress = async (req, res) => {
  try {
    const { id } = req.params;

    const address = await Address.findByIdAndDelete(id);

    if (!address) {
      return res.status(404).json({
        message: "Address not found",
      });
    }

    res.status(200).json({
      message: "Address deleted successfully",
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      message: "Server error",
    });
  }
};

// Set Default Address
export const setDefaultAddress = async (req, res) => {
  try {
    const { id } = req.params;

    const address = await Address.findById(id);

    if (!address) {
      return res.status(404).json({
        message: "Address not found",
      });
    }

    await Address.updateMany({ user: address.user }, { isDefault: false });

    address.isDefault = true;
    await address.save();

    res.status(200).json({
      message: "Default address updated successfully",
      address,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      message: "Server error",
    });
  }
};