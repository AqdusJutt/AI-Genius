import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';

const userSchema = new mongoose.Schema(
  {
    fullName: {
      type: String,
      required: [true, 'Please provide your full name'],
      trim: true,
    },
    email: {
      type: String,
      required: [true, 'Please provide your email'],
      unique: true,
      lowercase: true,
      trim: true,
      match: [
        /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/,
        'Please provide a valid email address',
      ],
    },
    password: {
      type: String,
      required: [true, 'Please provide a password'],
      minlength: [6, 'Password must be at least 6 characters long'],
    },
    role: {
      type: String,
      enum: ['Free_User', 'Premium_User', 'Admin'],
      default: 'Free_User',
    },
    refreshToken: {
      type: String,
      default: null,
    },
  },
  {
    timestamps: true,
  }
);

// Hash password before saving to DB
userSchema.pre('save', async function (next) {
  // Only hash password if it is modified
  if (!this.isModified('password')) {
    return next();
  }

  try {
    const salt = await bcrypt.genSalt(12);
    this.password = await bcrypt.hash(this.password, salt);
    next();
  } catch (error) {
    next(error);
  }
});

// Compare password method
userSchema.methods.comparePassword = async function (enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

const MongooseUser = mongoose.model('User', userSchema);

// --- In-Memory Mock Database Fallback ---
let mockUsersStore = [];

const initializeMockStore = async () => {
  // Seed the store on startup
  const salt = await bcrypt.genSalt(12);
  mockUsersStore = [
    {
      _id: 'mock-admin-id-12345',
      fullName: 'System Administrator',
      email: 'admin@aigenius.com',
      password: await bcrypt.hash('Admin@123', salt),
      role: 'Admin',
      refreshToken: null,
      createdAt: new Date().toISOString(),
    },
    {
      _id: 'mock-premium-id-12345',
      fullName: 'Premium User',
      email: 'premium@aigenius.com',
      password: await bcrypt.hash('Premium@123', salt),
      role: 'Premium_User',
      refreshToken: null,
      createdAt: new Date().toISOString(),
    },
    {
      _id: 'mock-free-id-12345',
      fullName: 'Free Tier User',
      email: 'free@aigenius.com',
      password: await bcrypt.hash('Free@123', salt),
      role: 'Free_User',
      refreshToken: null,
      createdAt: new Date().toISOString(),
    },
  ];
};
initializeMockStore();

class MockUserModel {
  static async findOne({ email }) {
    const user = mockUsersStore.find((u) => u.email === email.toLowerCase().trim());
    const result = user ? MockUserModel.wrapUser(user) : null;
    return {
      then: (resolve) => resolve(result),
    };
  }

  static async findById(id) {
    const user = mockUsersStore.find((u) => u._id === id);
    const result = user ? MockUserModel.wrapUser(user) : null;
    return {
      select: () => result,
      then: (resolve) => resolve(result),
    };
  }

  static async findByIdAndUpdate(id, updates) {
    const userIdx = mockUsersStore.findIndex((u) => u._id === id);
    let result = null;
    if (userIdx !== -1) {
      if (updates.refreshToken !== undefined) {
        mockUsersStore[userIdx].refreshToken = updates.refreshToken;
      }
      result = MockUserModel.wrapUser(mockUsersStore[userIdx]);
    }
    return {
      then: (resolve) => resolve(result),
    };
  }

  static find() {
    const list = mockUsersStore.map((u) => MockUserModel.wrapUser(u));
    const query = {
      select: () => ({
        sort: () => ({
          then: (resolve) => resolve(list),
        }),
        then: (resolve) => resolve(list),
      }),
      then: (resolve) => resolve(list),
    };
    return query;
  }

  static create(userData) {
    return new Promise(async (resolve, reject) => {
      try {
        const salt = await bcrypt.genSalt(12);
        const hashedPassword = await bcrypt.hash(userData.password, salt);
        
        const newUser = {
          _id: `mock-user-${Date.now()}`,
          fullName: userData.fullName,
          email: userData.email.toLowerCase().trim(),
          password: hashedPassword,
          role: userData.role || 'Free_User',
          refreshToken: null,
          createdAt: new Date().toISOString(),
        };
        
        mockUsersStore.push(newUser);
        resolve(MockUserModel.wrapUser(newUser));
      } catch (err) {
        reject(err);
      }
    });
  }

  static wrapUser(user) {
    if (user.comparePassword) return user;
    
    const wrapped = { ...user };
    
    wrapped.comparePassword = async function (enteredPassword) {
      return await bcrypt.compare(enteredPassword, user.password);
    };
    
    wrapped.save = async function () {
      const idx = mockUsersStore.findIndex((u) => u._id === user._id);
      if (idx !== -1) {
        mockUsersStore[idx].refreshToken = this.refreshToken;
        mockUsersStore[idx].fullName = this.fullName;
        mockUsersStore[idx].email = this.email;
        mockUsersStore[idx].role = this.role;
        mockUsersStore[idx].password = this.password;
      }
      return this;
    };
    
    return wrapped;
  }
}

// --- Dynamic Delegator Model ---
const UserDelegator = {
  findOne: (...args) => (global.useMockDb ? MockUserModel.findOne(...args) : MongooseUser.findOne(...args)),
  findById: (...args) => (global.useMockDb ? MockUserModel.findById(...args) : MongooseUser.findById(...args)),
  findByIdAndUpdate: (...args) => (global.useMockDb ? MockUserModel.findByIdAndUpdate(...args) : MongooseUser.findByIdAndUpdate(...args)),
  find: (...args) => (global.useMockDb ? MockUserModel.find(...args) : MongooseUser.find(...args)),
  create: (...args) => (global.useMockDb ? MockUserModel.create(...args) : MongooseUser.create(...args)),
};

export default UserDelegator;
