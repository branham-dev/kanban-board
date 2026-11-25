-- migrate:up

CREATE TABLE user_preferences (
    user_id UUID PRIMARY KEY,
    last_board_id UUID,

    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    CONSTRAINT fk_user_preferences_user
        FOREIGN KEY (user_id)
        REFERENCES users(id)
        ON DELETE CASCADE
);

-- migrate:down

DROP TABLE user_preferences;