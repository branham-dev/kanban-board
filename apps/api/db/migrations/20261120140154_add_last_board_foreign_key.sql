-- migrate:up

ALTER TABLE user_preferences
ADD CONSTRAINT fk_user_preferences_last_board
FOREIGN KEY (last_board_id)
REFERENCES boards(id)
ON DELETE SET NULL;

-- migrate:down

ALTER TABLE user_preferences
DROP CONSTRAINT fk_user_preferences_last_board;