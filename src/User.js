export default class User {
    constructor(userId, username, email, password) {
        this.userId = userId;
        this.username = username;
        this.email = email;
        this.password = password;
    }
    static create(userId, username, email, password){
        return new User(userId, username, email, password);
    }
}
