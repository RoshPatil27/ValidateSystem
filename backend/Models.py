class User:
    def __init__(self, email, phone, password):
        self.email = email
        self.phone = phone
        self.password = password

    def to_dict(self):
        return {
            "email": self.email,
            "phone": self.phone,
            "password": self.password
        }
